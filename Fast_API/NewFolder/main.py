# app/main.py
from fastapi import FastAPI,Depends
from db import engine, Base
import auth

Base.metadata.create_all(bind=engine)  # for demo; use alembic in prod

app = FastAPI(title="Auth Example")

app.include_router(auth.router, prefix="/auth", tags=["auth"])

@app.get("/me")
def me(user = Depends(auth.get_current_user)):
    return {"email": user.email, "role": user.role}
