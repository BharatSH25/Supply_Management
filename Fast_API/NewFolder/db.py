# app/db.py
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import os
from config import DATABASE_URL

# Example MySQL connection URL
# Format: mysql+pymysql://<username>:<password>@<host>:<port>/<database>

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # checks connection validity before each use
    pool_recycle=3600,   # recycles connections every hour
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
