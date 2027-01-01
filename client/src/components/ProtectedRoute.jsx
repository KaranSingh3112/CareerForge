import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext.js";

function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <p className="p-8 text-center">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
}

export default ProtectedRoute;