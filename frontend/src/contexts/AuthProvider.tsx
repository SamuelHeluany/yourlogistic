import { useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";

export const LOCAL_STORAGE_KEY = "@yourlogistic:user";

export function AuthProvider({ children }: { children: ReactNode }) {
  // armazena informação do usuario quando ta logado
  const [session, setSession] = useState<null | UserAPIResponse>(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  function save(data: UserAPIResponse) {
    setSession(data);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  }

  function remove() {
    setSession(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  }
  return <AuthContext value={{ session, save, remove }}>{children}</AuthContext>;
}
