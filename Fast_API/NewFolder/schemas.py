# app/schemas.py
from pydantic import BaseModel, EmailStr
from typing import Optional

class LoginRequest(BaseModel):
    email: EmailStr
    # OTP field or similar not included here — you will validate OTP before issuing tokens

class TokenResponse(BaseModel):
    access_expires_in: int

class UserOut(BaseModel):
    email: EmailStr
    role: str
    class Config:
        orm_mode = True
