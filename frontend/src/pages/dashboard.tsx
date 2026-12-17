import { useContext } from "react";
import CustomerDashboard from "./CustomerDashboard";
import { AuthContext } from "@/contexts/AuthContext";
import SaleDashboard from "./SaleDashboard";

export default function Dashboard() {
  const { session } = useContext(AuthContext);
  if (session?.user?.role === "customer") {
    return <CustomerDashboard />;
  }

  return <SaleDashboard />;
}
