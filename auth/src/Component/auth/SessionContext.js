// SessionContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;
const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [session, setSession] = useState({
    loading: true,
    loggedIn: false,
    verified: null,
    user: null,
  });

  const fetchSession = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/check_session`, {
        credentials: "include",
      });
      const data = await res.json();

      if (data.logged_in) {
        setSession({
          loading: false,
          loggedIn: true,
          verified: data.user.is_verified,
          user: data.user,
        });
      } else {
        setSession({ loading: false, loggedIn: false, verified: null, user: null });
      }
    } catch (err) {
      console.error("Session fetch failed:", err);
      setSession({ loading: false, loggedIn: false, verified: null, user: null });
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  // ✅ manually update session after login/logout
  const updateSession = (newData) => {
    setSession((prev) => ({ ...prev, ...newData, loading: false }));
  };

  return (
    <SessionContext.Provider value={{ session, updateSession, fetchSession }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => useContext(SessionContext);
