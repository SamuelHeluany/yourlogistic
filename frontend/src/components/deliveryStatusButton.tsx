import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Repeat } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { statusDeliverSchema, type StatusDeliverSchema } from "@/schema/statusDelivery";
import { api } from "@/services/api";
import type { allDeliveriesProps } from "@/pages/SaleDeliveries";
import { Badge } from "./ui/badge";

type Props = {
  deliveryId: allDeliveriesProps["id"];
  currentStatus: allDeliveriesProps["status"];
};

const statusOptions = [
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
];

export default function DeliveryStatusButton({ deliveryId, currentStatus }: Props) {
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<StatusDeliverSchema>({
    resolver: zodResolver(statusDeliverSchema),
    values: {
      // "processing" não é uma opção do select, então fica vazio
      status: (currentStatus === "shipped" || currentStatus === "delivered"
        ? currentStatus
        : undefined) as StatusDeliverSchema["status"],
      description: "",
    },
  });

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen);
    if (!isOpen) {
      reset();
      setErrorMessage("");
    }
  }

  async function handleChangeStatus({ status }: StatusDeliverSchema) {
    try {
      setErrorMessage("");

      await api.post(`/deliveries/${deliveryId}/status`, {
        status,
      });

      handleOpenChange(false);
    } catch (error) {
      console.error(error);
      setErrorMessage("Não foi possível criar a encomenda.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button className="bg-transparent text-gray-600 border-[0.2px] border-gray hover:bg-transparent cursor-pointer h-8 rounded-sm w-8 md:w-30">
            <div className="flex items-center mx-1">
              <Repeat className="h-5 w-5 md:mr-1" />
              <p className="text-sm hidden md:block">Mudar status</p>
            </div>
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Altera status</DialogTitle>
          <DialogDescription>Insira o novo status abaixo.</DialogDescription>
          <DialogDescription>
            Status atual:
            {currentStatus === "processing" && (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 ml-1">
                Processando
              </Badge>
            )}
            {currentStatus === "shipped" && (
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 ml-1">
                Enviado
              </Badge>
            )}
            {currentStatus === "delivered" && (
              <Badge
                variant="outline"
                className="bg-emerald-50 text-emerald-700 border-emerald-200 ml-1"
              >
                <div className="flex">Entregue</div>
              </Badge>
            )}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(handleChangeStatus)}
          className="flex flex-col gap-4 w-full max-w-100"
        >
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  items={statusOptions}
                  value={field.value ?? null}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="w-45]">
                    <SelectValue placeholder="Selecione o status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.status && <p className="text-sm text-red-500">{errors.status.message}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700">Descrição do produto</label>
            <Textarea
              placeholder="Descreva o produto ou a encomenda..."
              className="min-h-24 resize-none"
              {...register("description")}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer rounded-sm h-8"
          >
            {isSubmitting ? "Alterando..." : "Alterar status"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
