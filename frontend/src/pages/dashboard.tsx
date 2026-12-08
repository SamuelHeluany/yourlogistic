import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { Package, Clock, Truck, CheckCircle2 } from "lucide-react";

export default function Dashboard() {
  const { session } = useContext(AuthContext);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Bem-vindo de volta, {session?.user?.name}. Aqui está o resumo das entregas.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Total</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">12</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
            <Package className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Processando</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">3</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Em trânsito</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">5</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Truck className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Entregues</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">4</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
