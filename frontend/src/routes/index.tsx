import { createBrowserRouter, Navigate } from "react-router-dom";
import { Login } from "@/pages/Login";

import { PrivateRoute } from "./PrivateRoute";
import { AppLayout } from "@/layouts/AppLayout"; // ajuste o caminho se salvou em outra pasta

import CustomerDeliveries from "@/pages/CustomerDeliveries";
import Dashboard from "@/pages/Dashboard";
import SaleDeliveries from "@/pages/SaleDeliveries";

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
          { path: "/customer-deliveries", element: <CustomerDeliveries /> },
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/deliveries", element: <SaleDeliveries /> },
        ],
      },
    ],
  },
]);
