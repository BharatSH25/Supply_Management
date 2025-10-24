# app/utils/server_sessions.py
import uuid
import time

# Global in-memory store: session_id -> { user_id, email, expires_at }
sessions = {}

def create_session(user_id: int, email: str, ttl: int = 3600, is_verified: str = "not_applied"):
    """Create a server-side session and return the session ID"""
    session_id = str(uuid.uuid4())
    expires_at = time.time() + ttl
    sessions[session_id] = {
        "user_id": user_id,
        "email": email,
        "expires_at": expires_at,
        "is_verified": is_verified
    }
    return session_id

def get_session(session_id: str):
    """Get session data if valid, otherwise return None"""
    session = sessions.get(session_id)
    if not session:
        return None
    if session["expires_at"] < time.time():
        del sessions[session_id]
        return None
    return session

def update_session(session_id: str, updates: dict):
    session = sessions.get(session_id)
    if session:
        session.update(updates)


def delete_session(session_id: str):
    """Delete a session"""
    if session_id in sessions:
        del sessions[session_id]
