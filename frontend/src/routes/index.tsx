import { createBrowserRouter, Navigate } from "react-router-dom";
import { Login } from "@/pages/Login";

import { PrivateRoute } from "./PrivateRoute";
import { AppLayout } from "@/layouts/AppLayout"; // ajuste o caminho se salvou em outra pasta
import Dashboard from "@/pages/dashboard";
import Deliveries from "@/pages/Deliveries";

export const router = createBrowserRouter([
  // Rotas Públicas
  {
    path: "/login",
    element: <Login />,
  },

  // Rotas Privadas
  {
    element: <PrivateRoute />,
    children: [
      {
        // Moldura compartilhada (Header + Sidebar em todas as páginas abaixo)
        element: <AppLayout />,
        children: [
          { path: "/", element: <Navigate to="/dashboard" replace /> },
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/deliveries", element: <Deliveries /> },
        ],
      },
    ],
  },
]);
