import { AuthContext } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import { CheckCircle2, Clock, Package, Truck } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import type { Delivery } from "./CustomerDeliveries";
import SaleDeliveries from "./SaleDeliveries";

export default function SaleDashboard() {
  const { session } = useContext(AuthContext);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  useEffect(() => {
    if (!session?.user?.id) return;

    async function fetchDeliveries() {
      try {
        const response = await api.get(`/deliveries`);
        setDeliveries(response.data);
      } catch (error) {
        console.error("Erro ao buscar entregas:", error);
      }
    }

    fetchDeliveries();
  }, [session?.user?.id]);

  const total = deliveries.length;
  const processing = deliveries.filter((item) => item.status === "processing").length;
  const shipped = deliveries.filter((item) => item.status === "shipped").length;
  const delivered = deliveries.filter((item) => item.status === "delivered").length;

  return (
    <div className="flex flex-col lg:flex-row items-stretch gap-6">
      {/* CABEÇALHO: WELCOME */}
      <div className="w-full lg:w-120 shrink-0 space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Resumo</h1>
          <p className="text-sm text-slate-500">
            Bem-vindo de volta, {session?.user?.name}. Aqui está o resumo das suas encomendas.
          </p>
        </div>

        {/* RESUMO DAS ENCOMENDAS NO GERAL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total de encomendas</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">{total}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <Package className="h-5 w-5" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Encomendas em processamento</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">{processing}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Encomendas enviadas</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">{shipped}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Truck className="h-5 w-5" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Encomendas entregues</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">{delivered}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
      {/* GET DAS ENCOMENDAS */}
      <SaleDeliveries
        className="max-w-none mx-0 mt-5 flex-1 w-full min-w-0"
        showDates={false}
        showCreateButton={false}
      />
    </div>
  );
}
