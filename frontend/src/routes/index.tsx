import { createBrowserRouter } from "react-router-dom";
import { Login } from "@/pages/Login";
// import { Dashboard } from "@/pages/Dashboard";
// import { PrivateRoute } from "@/components/PrivateRoute";
// import { AppLayout } from "@/layouts/AppLayout";

export const router = createBrowserRouter([
  // Rotas Públicas
  {
    path: "/",
    element: <Login />,
  },

  // Rotas Privadas (Exigem autenticação)
  //   {
  //     element: <PrivateRoute />,
  //     children: [
  //       {
  //         element: <AppLayout />,
  //         children: [
  //           {
  //             path: "/",
  //             element: <Navigate to="/dashboard" replace />,
  //           },
  //           {
  //             path: "/dashboard",
  //             element: <Dashboard />,
  //           },
  //           // Futuras rotas:
  //           // { path: "/deliveries", element: <Deliveries /> },
  //         ],
  //       },
  //     ],
  //   },

  // Fallback para rotas inexistentes (404)
  //   {
  //     path: "*",
  //     element: <Navigate to="/dashboard" replace />,
  //   },
]);
