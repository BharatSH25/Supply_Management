import React from "react";
import { Navigate } from "react-router-dom";
import { useSession } from "../../Component/auth/SessionContext";

function ProtectedRoute({ element: Component }) {
  const { session } = useSession();
  

  if (session.loading) return <div>Loading...</div>;
  if (!session.loggedIn) return <Navigate to="/" replace />;
  if (session.verified !== "verified") return <Navigate to="/register" replace />;

  return <Component />;
}

export default ProtectedRoute;
