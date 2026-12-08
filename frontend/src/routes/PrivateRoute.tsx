import { AuthContext } from "@/contexts/AuthContext";
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";

export function PrivateRoute() {
  const { session } = useContext(AuthContext);
  // se nao tiver logado, volta pro login
  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
