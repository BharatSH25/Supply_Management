import random
import smtplib
from datetime import datetime, timedelta
from app.config import SMTP_EMAIL, SMTP_PASS, OTP_EXPIRY_MINUTES

# In-memory OTP store: {email: (otp, expiry_time)}
otp_store = {}

def generate_otp():
    return str(random.randint(100000, 999999))

def send_otp_email(to_email: str, otp: str):
    message = f"Subject: Your OTP\n\nYour OTP is: {otp}"
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(SMTP_EMAIL, SMTP_PASS)
        server.sendmail(SMTP_EMAIL, to_email, message)

def save_otp(email: str, otp: str,name: str,phone:str):
    expiry = datetime.now() + timedelta(minutes=5)
    otp_store[email] = {
        "otp": otp,
        "name": name,
        "phone": phone,
        "expiry": expiry
    }

def verify_otp(email: str, otp: str):
    """Verify OTP and return stored user info if valid"""
    if email not in otp_store:
        return False, "No OTP found"

    data = otp_store[email]
    
    if datetime.now() > data["expiry"]:
        del otp_store[email]
        return False, "OTP expired"
    
    if otp != data["otp"]:
        return False, "Invalid OTP"
    
    # OTP is valid, extract user info
    name = data["name"]
    phone = data["phone"]
    
    # Remove temporary OTP entry
    del otp_store[email]
    
    return True, {"name": name, "phone": phone}
