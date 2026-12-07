import { createBrowserRouter } from "react-router-dom";
import { Login } from "@/pages/Login";
import Dashboard from "@/pages/dashboard";
// import { Dashboard } from "@/pages/Dashboard";
// import { PrivateRoute } from "@/components/PrivateRoute";
// import { AppLayout } from "@/layouts/AppLayout";

export const router = createBrowserRouter([
  // Rotas Públicas
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
]);
