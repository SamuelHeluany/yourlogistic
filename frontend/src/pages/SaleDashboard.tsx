import { AuthContext } from "@/contexts/AuthContext";
import { CheckCircle2, Clock, Package, Truck } from "lucide-react";
import { useContext } from "react";

export default function SaleDashboard() {
  const { session } = useContext(AuthContext);

  return (
    <div className="flex flex-col lg:flex-row items-stretch gap-6">
      <div className="w-full gap-5 shrink-0 space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Resumo</h1>
          <p className="text-sm text-slate-500">
            Bem-vindo de volta, {session?.user?.name}. Aqui está o resumo das suas encomendas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total de encomendas</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">10</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <Package className="h-5 w-5" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Encomendas em processamento</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">40</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="h-5 w-5" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Encomendas enviadas</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">30</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Truck className="h-5 w-5" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Encomendas entregues</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">20</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
