import { CirclePlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { createDeliverySchema, type CreateDeliverySchema } from "@/schema/createDelivery";

interface CreateDeliveryProps {
  onCreated?: () => void;
}

interface userProps {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function CreateDelivery({ onCreated }: CreateDeliveryProps) {
  const { session } = useContext(AuthContext);
  const [users, setUsers] = useState<userProps[]>([]);
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateDeliverySchema>({
    resolver: zodResolver(createDeliverySchema),
    defaultValues: {
      user_id: "",
      description: "",
    },
  });

  useEffect(() => {
    if (!session?.user?.id || session?.user?.role === "customer") return;

    let ignore = false;

    async function fetchUsers() {
      try {
        const response = await api.get<userProps[]>(`/users`);
        if (!ignore) {
          const customers = response.data.filter((user) => user.role === "customer");
          setUsers(customers);
        }
      } catch (error) {
        console.error("Erro buscar usuários: ", error);
      }
    }

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, [session?.user?.id, session?.user?.role]);

  async function handleCreate(data: CreateDeliverySchema) {
    setErrorMessage("");

    try {
      await api.post("/deliveries", {
        user_id: data.user_id,
        description: data.description.trim(),
      });

      reset();
      setOpen(false);
      onCreated?.();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Erro ao criar encomenda.";
        setErrorMessage(message);
        console.log("Resposta do backend:", error.response?.data);
      } else {
        setErrorMessage("Ocorreu um erro inesperado.");
      }
    }
  }

  return (
    <div>
      <Dialog
        open={open}
        onOpenChange={(isOpen) => {
          setOpen(isOpen);
          if (!isOpen) {
            reset();
            setErrorMessage("");
          }
        }}
      >
        <DialogTrigger
          render={
            <Button className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer h-8 rounded-sm w-8 md:w-40">
              <div className="flex items-center mx-1">
                <CirclePlus className="h-5 w-5  md:mr-1" />
                <p className="text-sm hidden md:block">Nova encomenda</p>
              </div>
            </Button>
          }
        />

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova encomenda</DialogTitle>
            <DialogDescription>Insira as informações da encomenda abaixo.</DialogDescription>
          </DialogHeader>

          <form
            onSubmit={handleSubmit(handleCreate)}
            className="flex flex-col gap-4 w-full max-w-100"
          >
            {/* Nome do cliente */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">Nome do cliente</label>

              <Controller
                name="user_id"
                control={control}
                render={({ field }) => {
                  const selectedUser = users.find((user) => String(user.id) === field.value);

                  return (
                    <Select
                      value={field.value}
                      onValueChange={(value) => field.onChange(value ?? "")}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecione um cliente">
                          {selectedUser ? selectedUser.name : null}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Clientes</SelectLabel>
                          {users.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  );
                }}
              />
              {errors.user_id && <p className="text-sm text-red-500">{errors.user_id.message}</p>}
            </div>

            {/* Descrição */}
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
              className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer rounded-sm h-8 max-w-100"
            >
              {isSubmitting ? "Criando..." : "Criar encomenda"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
