from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import JSONResponse

from sqlalchemy.orm import Session
from app.schemas.user import RegisterRequest, VerifyOTPRequest
from app.database import get_db
from app.crud import user as crud_user
from app.utils import otp as otp_utils
from fastapi import Request, Response
from app.utils import server_sessions  # ✅ import here
import json

router = APIRouter()

@router.post("/register")
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    # Check if email or phone exists
    if crud_user.get_user_by_email_or_phone(db, req.email, req.phone):
        raise HTTPException(status_code=400, detail="Email or phone already registered")
    
    # Generate and send OTP
    otp_code = otp_utils.generate_otp()
    print("OTP CODE o",otp_code)
    # otp_utils.send_otp_email(req.email, otp_code)
    otp_utils.save_otp(req.email, otp_code,req.name,req.phone)
    
    return {"message": f"OTP {otp_code} sent to your email"}

@router.post("/verify_otp")
def verify_otp(req: VerifyOTPRequest, db: Session = Depends(get_db), request: Request = None):
    valid, data = otp_utils.verify_otp(req.email, req.otp)
    if not valid:
        raise HTTPException(status_code=400, detail=data)  # `data` contains error msg here

    # Use stored registration info
    name = data["name"]
    phone = data["phone"]

    # Save user in DB
    user = crud_user.create_user(db, name=name, email=req.email, phone=phone)

    # Create server-side session
    session_id = server_sessions.create_session(user.id, user.email)

    # Create Response and set cookie
    response = Response(content='{"message": "OTP verified. Registration complete"}', media_type="application/json")
    response.set_cookie(
        key="session_id",
        value=session_id,
        httponly=True,
        max_age=3600,  # 1 hour
        samesite="lax"
    )

    return response



def get_current_user(request: Request, db: Session = Depends(get_db)):
    # Get session_id from cookies
    print(request.cookies)
    session_id = request.cookies.get("session_id")
    if not session_id:
        return False,"Not Logged In",{}

    # Validate session
    session = server_sessions.get_session(session_id)
    if not session:
        return False,"Session Timeout",{}

    # Fetch user from DB
    user = crud_user.get_user_by_id(db, session["user_id"])
    if not user:
        return False, "User not found", {}

    return True,"User details",{
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "phone": user.phone
    }


# Step 1: Login route
@router.post("/login")
def login(req: dict, request: Request, db: Session = Depends(get_db)):
    """
    req: { "email": "user@example.com" }
    """

    # 1️⃣ Check if user already has valid session
    session_id = request.cookies.get("session_id")
    print("session_id",session_id)
    if session_id:
        session = server_sessions.get_session(session_id)
        print("Sessions: ",session)
        if session:
            # User already logged in
            user = crud_user.get_user_by_id(db, session["user_id"])
            return JSONResponse(
                status_code=200,
                content={
                    "message": "Already logged in",
                    "user": {
                        "id": user.id, 
                        "name": user.name,
                        "email": user.email,
                        "phone": user.phone
                    }
                }
            )

    # 2️⃣ User not logged in → check if email exists
    user = crud_user.get_user_by_email(db, req["email"])
    if not user:
        raise HTTPException(status_code=404, detail="User not found. Please register first.")

    # 3️⃣ Generate OTP and send email
    otp_code = otp_utils.generate_otp()
    # otp_utils.send_otp_email(user.email, otp_code)
    print("OTP Code for login: ",otp_code)
    otp_utils.save_otp(user.email, otp_code, user.name, user.phone)

    return {"message": f"OTP {otp_code}sent to your email"}

@router.post("/login/verify_otp")
def login_verify_otp(req: dict, db: Session = Depends(get_db)):
    """
    req: { "email": "...", "otp": "123456" }
    """

    valid, data = otp_utils.verify_otp(req["email"], req["otp"])
    if not valid:
        raise HTTPException(status_code=400, detail=data)

    # OTP valid → get user
    user = crud_user.get_user_by_email(db, req["email"])

    # Create server-side session
    session_id = server_sessions.create_session(user.id, user.email,is_verified=user.is_verified )
    print("SeLoginssion is",session_id)
    # Set cookie and respond
        # ✅ Return proper JSON with user info
    response_data = {
        "message": "Login successful",
        "user": {
            "id": user.id,
            "email": user.email,
            "is_verified": user.is_verified
        }
    }
    response = Response(content=json.dumps(response_data), media_type="application/json")
    response.set_cookie(
        key="session_id",
        value=session_id,
        httponly=True,
        max_age=3600,
        samesite="lax"
    )
    return response

@router.get("/check_session")
def check_session(request: Request, db: Session = Depends(get_db)):
    session_id = request.cookies.get("session_id")
    print("Session is",session_id)
    if not session_id:
        raise HTTPException(status_code=401, detail="Not logged in")

    session = server_sessions.get_session(session_id)
    if not session:
        # 🧹 clear invalid cookie automatically
        response = JSONResponse(status_code=401, content={"detail": "Invalid session"})
        response.delete_cookie("session_id")
        return response

    user = crud_user.get_user_by_id(db, session["user_id"])
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return { 
        "logged_in": True, 
        "user": {
            "id": user.id, 
            "name": user.name,
            "email": user.email,
            "is_verified": session.get("is_verified", "not_applied")
        }
    }


# @router.get("/check_session")
# def check_session(request: Request, db: Session = Depends(get_db)):
#     session_id = request.cookies.get("session_id")
#     if not session_id:
#         raise HTTPException(status_code=401, detail="Not logged in")

#     session = server_sessions.get_session(session_id)
#     if not session:
#         raise HTTPException(status_code=401, detail="Invalid session")

#     user = crud_user.get_user_by_id(db, session["user_id"])
#     if not user:
#         raise HTTPException(status_code=401, detail="User not found")

#     return {"logged_in": True, "user": {"id": user.id, "name": user.name, "email": user.email}}






@router.post("/logout")
def logout(response: Response, session_id: str = None):
    """
    Invalidate the user's session and clear the cookie.
    """
    if session_id:
        server_sessions.delete_session(session_id)

    # Always remove cookie from browser
    response.delete_cookie(key="session_id")
    return {"message": "Logged out successfully"}




@router.post("/user/submit_form")
def submit_user_form(request: Request,form_data: dict, db: Session = Depends(get_db)):
    # Save UserDetails
    
    isValid, message, details = get_current_user(request,db)
    print("Form Data", form_data)
    if not isValid:
        return JSONResponse(content={"message": f"{message}"}, status_code=400)
    user_id = details.get("id")
    # details = crud_user.save_to_user_details(db, user_id, form_data)

    # # Save Owners
    # owners = crud_user.save_owners(db, user_id, form_data)

    # # Save Assets
    # assets = crud_user.save_assets(db, user_id, form_data)

    # # Save Bank
    # bank = crud_user.save_bank_detail(db, user_id, form_data)

    # # Save Prior Brands
    # prior_brands = crud_user.save_prior_brands(db, user_id, form_data)
    user = crud_user.update_verification_status(db,user_id,"applied")
        # ✅ Get the session_id from the request cookie
    session_id = request.cookies.get("session_id")
    if session_id:
        server_sessions.update_session(session_id, {"is_verified": "applied"})

    return JSONResponse(content={"message": "Form submitted successfully"}, status_code=201)

@router.get("/admin/verify/{id}")
def verify_request(id:int,db: Session = Depends(get_db)):
    crud_user.update_verification_status(db,id,"verified")