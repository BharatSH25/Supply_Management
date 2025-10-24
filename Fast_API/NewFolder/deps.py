# app/deps.py
from fastapi import Depends, Request
from .auth import get_current_user
from .db import SessionLocal

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def require_admin(user = Depends(get_current_user)):
    if user.role != "admin":
        from fastapi import HTTPException
        raise HTTPException(status_code=403, detail="Admin privileges required")
    return user
