import { Outlet } from "react-router-dom";

export function AppLayout() {
  return (
    <div className="min-h-dvh flex bg-slate-50">
      {/* Sidebar fixa aqui */}
      <aside className="hidden lg:flex w-64 flex-col bg-slate-900 text-white p-6">
        <span className="font-bold text-lg tracking-tight">YourLogistic</span>
        {/* Links de navegação: Dashboard, Encomendas, etc. */}
      </aside>

      {/* Conteúdo dinâmico das páginas internas */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
