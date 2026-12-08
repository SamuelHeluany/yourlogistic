import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginFormData } from "@/schema/login";
import { api } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const hasInvalidCredentials = Boolean(errors.email || errors.password || authError);

  async function handleLogin(data: LoginFormData) {
    try {
      setAuthError(false);

      const response = await api.post("/sessions", {
        email: data.email,
        password: data.password,
      });

      auth.save(response.data);
      console.log("Dados validados:", response.data);

      navigate("/dashboard");
    } catch (error) {
      setAuthError(true);
      console.error("Erro ao realizar login:", error);
    }
  }

  return (
    <div className="min-h-dvh w-full flex items-center justify-center bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden">
        {/* LADO ESQUERDO: Formulário */}
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 lg:py-16">
          <div className="mx-auto w-full max-w-sm">
            {/* Logo */}
            <div className="flex gap-2">
              <div className="mb-7 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-xs">
                <Truck className="h-6 w-6 stroke-[1.75]" />
              </div>
              <div className="flex h-12 w-50 items-center">
                <h2 className="font-bold text-[25px]">Yourlogistic</h2>
                <span className="text-blue-600 text-[25px]">.</span>
              </div>
            </div>

            {/* Título */}
            <div className="mb-7">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                Acesse sua central de entregas
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Gerencie encomendas, acompanhe status e registre logs em tempo real.
              </p>
            </div>

            {/* Alerta único de credenciais inválidas */}
            {hasInvalidCredentials && (
              <div className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                Login e/ou senha inválidos.
              </div>
            )}

            {/* Formulário */}
            <form onSubmit={handleSubmit(handleLogin)} className="space-y-4" noValidate>
              {/* Campo E-mail */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-slate-700 font-medium">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@email.com"
                  {...register("email")}
                  className="h-10 border-slate-200 bg-white focus-visible:ring-blue-600"
                />
              </div>

              {/* Campo Senha */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-700 font-medium">
                    Senha
                  </Label>
                  <a href="#" className="text-xs font-medium text-blue-600 hover:text-blue-500">
                    Esqueceu a senha?
                  </a>
                </div>

                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password")}
                    className="h-10 pr-10 border-slate-200 bg-white focus-visible:ring-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-10 mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-xs transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Entrando...
                  </>
                ) : (
                  "Entrar"
                )}
              </Button>
            </form>

            {/* Rodapé do formulário */}
            <p className="mt-6 text-center text-sm text-slate-500">
              Ainda não possui acesso?{" "}
              <a href="#" className="font-medium text-blue-600 hover:text-blue-500 hover:underline">
                Crie sua conta
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
