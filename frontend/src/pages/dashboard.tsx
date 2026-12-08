import { AuthContext } from "@/contexts/AuthContext";
import { useContext, useState } from "react";
import { useNavigate, NavLink, Outlet } from "react-router-dom";
import { Package, ClipboardList, Settings, LogOut, Menu, LayoutGrid } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Dashboard() {
  const { session, remove } = useContext(AuthContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  console.log("SESSÃO:", session);

  function handleLogout() {
    remove();

    navigate("/login");
  }
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50/70">
      {/* HEADER SUPERIOR */}
      <header className="sticky top-0 z-30 h-16 w-full bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between">
        {/* ESQUERDA: Menu Mobile + Logo */}
        <div className="flex items-center gap-3">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="lg:hidden text-slate-600" />}
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>

            <SheetContent side="left" className="w-64 p-0 flex flex-col">
              <SheetHeader className="h-16 px-6 flex flex-row items-center border-b border-slate-100">
                <SheetTitle className="text-left">
                  <span className="font-bold text-lg tracking-tight text-slate-900">
                    Yourlogistic<span className="text-blue-600">.</span>
                  </span>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex-1 p-4 space-y-1">
                <NavLink
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <LayoutGrid className="h-4 w-4 shrink-0" />
                  Dashboard
                </NavLink>
                {session?.user?.role === "sale" && (
                  <NavLink
                    to="/deliveries"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`
                    }
                  >
                    <Package className="h-4 w-4 shrink-0" />
                    Encomendas
                  </NavLink>
                )}

                <NavLink
                  to="/deliveries-logs"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <ClipboardList className="h-4 w-4 shrink-0" />
                  Logs de Encomendas
                </NavLink>

                <NavLink
                  to="/settings"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <Settings className="h-4 w-4 shrink-0" />
                  Configurações
                </NavLink>
              </nav>
            </SheetContent>
          </Sheet>

          {/* ESPAÇO DA LOGO */}
          <div className="flex items-center gap-2.5">
            {/* <img src="/logo.png" alt="Yourlogistic" className="h-8 w-auto object-contain" /> */}
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Yourlogistic<span className="text-blue-600">.</span>
            </span>
          </div>
        </div>

        {/* DIREITA: Nome do Usuário + Logout */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className=" sm:inline text-sm font-medium text-slate-900">
              Olá, {session?.user?.name}
            </span>
          </div>

          <Separator orientation="vertical" className="h-6 mx-1" />

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-slate-600 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            <LogOut className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </div>
      </header>

      {/* CORPO: SIDEBAR ESQUERDO + CONTEÚDO */}
      <div className="flex-1 flex">
        <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-white border-r border-slate-200/80">
          <nav className="flex-1 p-4 space-y-1">
            <NavLink
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              <LayoutGrid className="h-4 w-4 shrink-0" />
              Dashboard
            </NavLink>
            {session?.user?.role === "sale" && (
              <NavLink
                to="/deliveries"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Package className="h-4 w-4 shrink-0" />
                Encomendas
              </NavLink>
            )}

            <NavLink
              to="/deliveries-logs"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              <ClipboardList className="h-4 w-4 shrink-0" />
              Logs de Encomendas
            </NavLink>

            <NavLink
              to="/settings"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              <Settings className="h-4 w-4 shrink-0" />
              Configurações
            </NavLink>
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
