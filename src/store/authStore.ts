import { create } from "zustand";

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  clearToken: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  // Inicialização segura no lado cliente
  const initialToken = typeof window !== "undefined" ? localStorage.getItem("fogosaguia_admin_token") : null;

  return {
    token: initialToken,
    isAuthenticated: !!initialToken,
    setToken: (token: string) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("fogosaguia_admin_token", token);
        // Grava no cookie jwt_token com expiração de 24h para o Middleware
        document.cookie = `jwt_token=${token}; path=/; max-age=86400; SameSite=Strict; Secure`;
      }
      set({ token, isAuthenticated: true });
    },
    clearToken: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("fogosaguia_admin_token");
        // Remove o cookie jwt_token
        document.cookie = "jwt_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
      set({ token: null, isAuthenticated: false });
    },
  };
});
