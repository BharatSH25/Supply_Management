from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth

app = FastAPI()
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://192.168.1.155:3000",  # ✅ LAN access from other devices
]
 # allow all domains. In productio
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,            # domains allowed to make requests
    allow_credentials=True,           # needed to send cookies/session
    allow_methods=["*"],              # GET, POST, PUT, DELETE...
    allow_headers=["*"],              # all headers allowed
)
# Secret key for signing cookies (keep it secret!)
app.add_middleware(SessionMiddleware, secret_key="Tardid@2016")
app.include_router(auth.router, prefix="/auth", tags=["auth"]) 
