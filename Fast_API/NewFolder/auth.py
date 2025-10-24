# app/auth.py
from fastapi import APIRouter, Depends, HTTPException, Response, Request
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
import db, models, schemas
import os, hashlib, secrets
from fastapi.responses import JSONResponse

router = APIRouter()
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "change_this_in_prod")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15
REFRESH_TOKEN_EXPIRE_DAYS = 30

ACCESS_COOKIE_NAME = "access_token"
REFRESH_COOKIE_NAME = "refresh_token"
CSRF_COOKIE_NAME = "csrf_token"  # non-HttpOnly cookie for double-submit CSRF protection

def create_access_token(data: dict, expires_minutes: int = ACCESS_TOKEN_EXPIRE_MINUTES):
    payload = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=expires_minutes)
    payload.update({"exp": expire})
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    return token, expire

def generate_refresh_token():
    # generate a high-entropy random token (not JWT)
    token = secrets.token_urlsafe(64)
    return token

def hash_token(t: str) -> str:
    return hashlib.sha256(t.encode()).hexdigest()

def set_auth_cookies(response: Response, access_token: str, access_expire: datetime, refresh_token: str, refresh_expires: datetime, csrf_token: str=None):
    # Access token cookie (short lived) - HttpOnly? we store access token in memory usually.
    # But if you prefer cookie based, set HttpOnly. Here we set access cookie also HttpOnly for cookie-only flow.
    response.set_cookie(ACCESS_COOKIE_NAME, access_token, httponly=True, secure=True, samesite="strict", expires=int(access_expire.timestamp()))
    response.set_cookie(REFRESH_COOKIE_NAME, refresh_token, httponly=True, secure=True, samesite="strict", expires=int(refresh_expires.timestamp()))
    if csrf_token:
        # CSRF cookie must NOT be HttpOnly so frontend can read and send it back in header
        response.set_cookie(CSRF_COOKIE_NAME, csrf_token, httponly=False, secure=True, samesite="strict", expires=int(refresh_expires.timestamp()))

def create_csrf_token():
    return secrets.token_urlsafe(32)

# Dependency to get DB session
def get_db():
    db_sess = db.SessionLocal()
    try:
        yield db_sess
    finally:
        db_sess.close()


@router.post("/login", response_model=schemas.TokenResponse)
def login(payload: schemas.LoginRequest, db: Session = Depends(get_db), request: Request = None):
    email = payload.email.lower()

    # Check if user exists
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user:
        # User not found
        return JSONResponse(status_code=404, content={"detail": "User not found"})

    # issue access token
    access_payload = {"sub": str(user.id), "email": user.email, "role": user.role}
    access_token, access_exp = create_access_token(access_payload)

    # create refresh token and store hash in DB
    refresh_value = generate_refresh_token()
    refresh_hash = hash_token(refresh_value)
    refresh_exp = datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)

    rt = models.RefreshToken(
        user_id=user.id,
        token_hash=refresh_hash,
        expires_at=refresh_exp,
        user_agent=request.headers.get("user-agent", "")[:255]
    )
    db.add(rt)
    db.commit()

    # create CSRF token for double-submit protection
    csrf_token = create_csrf_token()

    # Set cookies using JSONResponse
    response = JSONResponse(
        content={"access_expires_in": ACCESS_TOKEN_EXPIRE_MINUTES * 60}
    )
    set_auth_cookies(response, access_token, access_exp, refresh_value, refresh_exp, csrf_token=csrf_token)

    return response

# Helper: get access token from Authorization header or cookie
def get_access_token_from_request(request: Request):
    auth: str = request.headers.get("Authorization")
    if auth and auth.lower().startswith("bearer "):
        return auth.split(" ", 1)[1]
    return request.cookies.get(ACCESS_COOKIE_NAME)

# Dependency to get current user from access token
def get_current_user(request: Request, db: Session = Depends(get_db)):
    token = get_access_token_from_request(request)
    if not token:
        raise HTTPException(status_code=401, detail="Missing access token")
    try:
        data = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = data.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token payload")
    except JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")

    user = db.query(models.User).get(int(user_id))
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# Refresh endpoint with rotation
@router.post("/refresh")
def refresh(request: Request, response: Response, db: Session = Depends(get_db)):
    # CSRF check: frontend must send X-CSRF header with value from non-httpOnly cookie
    csrf_from_header = request.headers.get("x-csrf-token")
    csrf_cookie = request.cookies.get(CSRF_COOKIE_NAME)
    if csrf_cookie and csrf_cookie != csrf_from_header:
        raise HTTPException(status_code=401, detail="CSRF validation failed")

    refresh_value = request.cookies.get(REFRESH_COOKIE_NAME)
    if not refresh_value:
        raise HTTPException(status_code=401, detail="Missing refresh token")

    refresh_hash = hash_token(refresh_value)
    token_row = db.query(models.RefreshToken).filter(models.RefreshToken.token_hash == refresh_hash).first()
    if not token_row:
        # Could be reused/rotated token (possible theft) — revoke all tokens for user or take other action
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    # check expiry
    if token_row.expires_at < datetime.utcnow():
        # remove if expired
        db.delete(token_row)
        db.commit()
        raise HTTPException(status_code=401, detail="Refresh token expired")

    # token is valid -> rotate: delete the old row and create a new one
    user = token_row.user
    db.delete(token_row)
    db.commit()

    new_refresh_value = generate_refresh_token()
    new_hash = hash_token(new_refresh_value)
    new_exp = datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    new_row = models.RefreshToken(user_id=user.id, token_hash=new_hash, expires_at=new_exp, user_agent=request.headers.get("user-agent", "")[:255])
    db.add(new_row)
    db.commit()

    # issue new access token
    access_payload = {"sub": str(user.id), "email": user.email, "role": user.role}
    access_token, access_exp = create_access_token(access_payload)
    csrf_token = create_csrf_token()

    set_auth_cookies(response, access_token, access_exp, new_refresh_value, new_exp, csrf_token=csrf_token)
    return {"access_expires_in": ACCESS_TOKEN_EXPIRE_MINUTES * 60}

# Logout
@router.post("/logout")
def logout(request: Request, response: Response, db: Session = Depends(get_db)):
    # CSRF check as above
    csrf_from_header = request.headers.get("x-csrf-token")
    csrf_cookie = request.cookies.get(CSRF_COOKIE_NAME)
    if csrf_cookie and csrf_cookie != csrf_from_header:
        raise HTTPException(status_code=401, detail="CSRF validation failed")

    refresh_value = request.cookies.get(REFRESH_COOKIE_NAME)
    if refresh_value:
        refresh_hash = hash_token(refresh_value)
        db.query(models.RefreshToken).filter(models.RefreshToken.token_hash == refresh_hash).delete()
        db.commit()

    # clear cookies
    response.delete_cookie(ACCESS_COOKIE_NAME)
    response.delete_cookie(REFRESH_COOKIE_NAME)
    response.delete_cookie(CSRF_COOKIE_NAME)
    return {"msg": "logged out"}
