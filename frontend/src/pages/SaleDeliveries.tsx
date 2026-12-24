import { useContext, useEffect, useState } from "react";
import { Package, ChevronDown, Clock, Truck, CheckCircle2, PackageCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";
import { AuthContext } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import { cn } from "cn";
import type { DeliveriesProps, DeliveryLog } from "./CustomerDeliveries";
import CreateDelivery from "@/components/CreateDelivery";
import DeliveryStatusButton from "@/components/deliveryStatusButton";

export interface allDeliveriesProps {
  id: string;
  description: string;
  status: "processing" | "shipped" | "delivered";
  createdAt: string;
  updatedAt: string;
  user: {
    name: string;
  };
}

export default function SaleDeliveries({
  className,
  showDates = true,
  showCreateButton = true,
}: DeliveriesProps) {
  const { session } = useContext(AuthContext);
  const [openId, setOpenId] = useState<string | null>(null);
  const [allDeliveries, setAllDeliveries] = useState<allDeliveriesProps[]>([]);
  const [deliveryLogs, setDeliveryLogs] = useState<DeliveryLog[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // quantidade de encomendas por página
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!session?.user?.id) return;

    let ignore = false;

    async function fetchDeliveries() {
      try {
        const response = await api.get(`/deliveries`);
        if (!ignore) {
          setAllDeliveries(response.data);
        }
      } catch (error) {
        console.error("Erro ao buscar entregas: ", error);
      }
    }

    fetchDeliveries();

    return () => {
      ignore = true;
    };
  }, [session?.user?.id, refreshKey]);

  async function toggleOpen(deliveryId: string) {
    if (openId === deliveryId) {
      setOpenId(null);
      return;
    }

    setOpenId(deliveryId);
    setDeliveryLogs([]);

    try {
      const response = await api.get(`/delivery-logs/${deliveryId}/show`);
      setDeliveryLogs(response.data.logs ?? []);
    } catch (error) {
      console.error("Erro ao buscar logs:", error);
    }
  }

  const totalPages = Math.max(1, Math.ceil(allDeliveries.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDeliveries = allDeliveries.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className={cn("max-w-8xl mx-auto space-y-6 flex flex-col", className)}>
      {/* CABEÇALHO */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Encomendas</h1>
          <p className="text-sm text-slate-500">Gerencie e acompanhe os pedidos cadastrados.</p>
        </div>
        {showCreateButton && <CreateDelivery onCreated={() => setRefreshKey((prev) => prev + 1)} />}
      </div>

      <div className="flex-1 bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden flex flex-col justify-start">
        {paginatedDeliveries.map((delivery) => {
          const isOpen = openId === delivery.id;

          return (
            <div key={delivery.id}>
              {/* LINHA DO PEDIDO */}
              <div
                className={
                  showDates
                    ? "grid grid-cols-1 md:grid-cols-[1fr_150px_200px_220px] items-center gap-4 p-4 hover:bg-slate-50/80 transition-colors"
                    : "flex items-center justify-between gap-4 p-4 hover:bg-slate-50/80 transition-colors"
                }
              >
                {/* COLUNA 1: ICONE STATUS */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    {delivery.status === "processing" && <Package className="h-5 w-5" />}
                    {delivery.status === "shipped" && <Truck className="h-5 w-5" />}
                    {delivery.status === "delivered" && <PackageCheck className="h-5 w-5" />}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {delivery.description}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{delivery.user.name}</p>
                  </div>
                </div>

                {/* COLUNA 2: DATES*/}
                {showDates && (
                  <div className="hidden md:block">
                    <p className="text-xs text-slate-400">Criado</p>
                    <p className="text-xs font-medium text-slate-700 mt-0.5 tabular-nums">
                      {new Date(delivery.createdAt).toLocaleString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                )}

                {showDates && (
                  <div className="hidden md:block">
                    <p className="text-xs text-slate-400">Última atualização</p>
                    <p className="text-xs font-medium text-slate-700 mt-0.5 tabular-nums">
                      {new Date(delivery.updatedAt).toLocaleString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                )}

                {/* COLUNA3: status badge */}
                <div className="flex items-center justify-between md:justify-end gap-2.5">
                  {delivery.status === "processing" && (
                    <Badge
                      variant="outline"
                      className="bg-amber-50 text-amber-700 border-amber-200"
                    >
                      Processando
                    </Badge>
                  )}

                  {delivery.status === "shipped" && (
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Em trânsito
                    </Badge>
                  )}

                  {delivery.status === "delivered" && (
                    <Badge
                      variant="outline"
                      className="bg-emerald-50 text-emerald-700 border-emerald-200"
                    >
                      <div className="flex">Entregue</div>
                    </Badge>
                  )}
                  <div className="flex w-full justify-end">
                    <DeliveryStatusButton
                      deliveryId={delivery.id}
                      currentStatus={delivery.status}
                    />
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleOpen(delivery.id)}
                    className="h-8 w-8 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </div>
              </div>

              {/* DROPDOWN EMBAIXO DO PEDIDO */}
              {isOpen && (
                <div className="px-4 pb-4 pt-2 bg-slate-50/70 border-t border-slate-100">
                  <div className="p-4 rounded-lg bg-white border border-slate-200/80 space-y-3">
                    <p className="text-xs font-medium text-slate-700">Status da Entrega</p>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center gap-2 p-2.5 rounded-lg border bg-amber-50/60 border-amber-200 text-amber-800 text-xs font-medium">
                        <Clock className="h-4 w-4 shrink-0" />
                        <span>Processando</span>
                      </div>

                      <div
                        className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs font-medium ${
                          delivery.status === "shipped" || delivery.status === "delivered"
                            ? "bg-blue-50/60 border-blue-200 text-blue-800"
                            : "bg-slate-50 border-slate-200 text-slate-400"
                        }`}
                      >
                        <Truck className="h-4 w-4 shrink-0" />
                        <span>Em trânsito</span>
                      </div>

                      <div
                        className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs font-medium ${
                          delivery.status === "delivered"
                            ? "bg-emerald-50/60 border-emerald-200 text-emerald-800"
                            : "bg-slate-50 border-slate-200 text-slate-400"
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>Entregue</span>
                      </div>
                    </div>
                  </div>
                  {/* TIMELINE VERTICAL */}
                  <div className="p-4 rounded-lg bg-white border border-slate-200/80 space-y-3">
                    <p className="text-xs font-medium text-slate-700">Histórico</p>

                    {deliveryLogs.length === 0 ? (
                      <p className="text-xs text-slate-400">Sem histórico de rastreio.</p>
                    ) : (
                      <div className="relative pl-5 space-y-4 before:absolute before:left-1.25 before:top-1.5 before:bottom-1.5 before:w-px before:bg-slate-200">
                        {deliveryLogs.map((log, index) => (
                          <div key={`${log.updatedAt}-${index}`} className="relative">
                            <span className="absolute -left-5 top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white bg-blue-600" />
                            <p className="text-sm text-slate-800">
                              {log.description === "shipped" ? (
                                "Saiu do local de destino"
                              ) : (
                                <>
                                  {delivery.status == "delivered"
                                    ? "Entregue ao destinatário"
                                    : `Em trânsito - ${log.description}`}
                                </>
                              )}
                              {/* {log.description} */}
                            </p>
                            <p className="text-xs text-slate-400">
                              {new Date(log.updatedAt).toLocaleString("pt-BR")}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* PAGINAÇÃO */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 ">
          <p className="text-xs text-slate-500">
            Página <span className="font-medium text-slate-700">{currentPage}</span> de{" "}
            <span className="font-medium text-slate-700">{totalPages}</span>
          </p>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setCurrentPage((prev) => Math.max(prev - 1, 1));
                setOpenId(null); // fecha qualquer dropdown aberto ao trocar de página
              }}
              disabled={currentPage === 1}
              className="h-8 text-xs cursor-pointer"
            >
              Anterior
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                setOpenId(null);
              }}
              disabled={currentPage === totalPages}
              className="h-8 text-xs cursor-pointer"
            >
              Próxima
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
