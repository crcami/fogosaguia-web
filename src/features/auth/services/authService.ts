import { api } from "@/services/api";
import {
  LoginRequest,
  LoginResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ValidateTokenRequest,
} from "../types/auth.types";

export const authService = {
  /**
   * Realiza o login do administrador
   */
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    return api.post<LoginResponse>("/api/auth/login", data);
  },

  /**
   * Dispara o e-mail de recuperação de senha
   */
  forgotPassword: async (data: ForgotPasswordRequest): Promise<void> => {
    return api.post<void>("/api/auth/forgot-password", data);
  },

  /**
   * Valida se o token temporário de redefinição é válido
   */
  validateToken: async (token: string): Promise<boolean> => {
    const data: ValidateTokenRequest = { token };
    return api.post<boolean>("/api/auth/validate-token", data);
  },

  /**
   * Conclui a redefinição de senha com o novo password
   */
  resetPassword: async (data: ResetPasswordRequest): Promise<void> => {
    return api.post<void>("/api/auth/reset-password", data);
  },
};
