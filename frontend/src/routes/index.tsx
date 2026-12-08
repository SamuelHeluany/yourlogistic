import { createBrowserRouter } from "react-router-dom";
import { Login } from "@/pages/Login";
import Dashboard from "@/pages/dashboard";
import { PrivateRoute } from "./PrivateRoute";

export const router = createBrowserRouter([
  // Rotas Públicas
  {
    path: "/login",
    element: <Login />,
  },
  // Rotas privadas
  {
    element: <PrivateRoute />,
    children: [{ path: "/dashboard", element: <Dashboard /> }],
  },
]);
