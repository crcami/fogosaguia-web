"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { authService } from "../services/authService";
import styles from "./LoginForm.module.css";

// Schemas
const loginSchema = z.object({
  email: z.string().email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres."),
});

const forgotPasswordSchema = z.object({
  email: z.string().email("Informe um e-mail válido."),
});

type LoginFormData = z.infer<typeof loginSchema>;
type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export function LoginForm() {
  const router = useRouter();
  const setToken = useAuthStore((state) => state.setToken);
  
  const [mode, setMode] = useState<"login" | "forgot-password" | "success">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Forms
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const forgotForm = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  // Handlers
  const onLoginSubmit = async (data: LoginFormData) => {
    setApiError(null);
    try {
      const response = await authService.login(data);
      if (response && response.token) {
        setToken(response.token);
        router.push("/admin/dashboard");
      } else {
        setApiError("Erro na autenticação. Tente novamente.");
      }
    } catch (err: any) {
      setApiError(err.message || "Credenciais inválidas. Verifique seu e-mail e senha.");
    }
  };

  const onForgotSubmit = async (data: ForgotPasswordFormData) => {
    setApiError(null);
    try {
      await authService.forgotPassword(data);
      setMode("success");
    } catch (err: any) {
      setApiError(err.message || "E-mail de administrador não encontrado.");
    }
  };

  if (mode === "success") {
    return (
      <div className={styles.form} style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <CheckCircle size={48} color="#10B981" />
        </div>
        <h3 style={{ fontSize: "1.25rem", color: "#fff", marginBottom: "8px", fontWeight: 700 }}>
          E-mail Enviado!
        </h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9375rem", marginBottom: "24px" }}>
          Se o endereço estiver cadastrado, você receberá um link para redefinir sua senha em instantes.
        </p>
        <button
          type="button"
          className={styles.submitButton}
          onClick={() => {
            setMode("login");
            forgotForm.reset();
          }}
        >
          Voltar para o Login
        </button>
      </div>
    );
  }

  if (mode === "forgot-password") {
    return (
      <form className={styles.form} onSubmit={forgotForm.handleSubmit(onForgotSubmit)}>
        <button
          type="button"
          className={styles.forgotPassword}
          onClick={() => {
            setMode("login");
            setApiError(null);
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "none",
            background: "none",
            cursor: "pointer",
            padding: 0,
            marginBottom: "12px",
            alignSelf: "flex-start",
          }}
        >
          <ArrowLeft size={16} /> Voltar para o Login
        </button>

        <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem", marginBottom: "8px" }}>
          Digite seu e-mail de administrador cadastrado e nós lhe enviaremos as instruções de recuperação.
        </p>

        {apiError && (
          <div className={styles.errorMessage} style={{ marginBottom: "12px", fontSize: "0.875rem" }}>
            ⚠️ {apiError}
          </div>
        )}

        <div className={styles.inputGroup}>
          <label htmlFor="forgot-email" className={styles.label}>
            Email do Administrador
          </label>
          <input
            id="forgot-email"
            type="email"
            placeholder="Digite seu email administrativo"
            className={`${styles.input} ${forgotForm.formState.errors.email ? styles.inputError : ""}`}
            {...forgotForm.register("email")}
          />
          {forgotForm.formState.errors.email && (
            <span className={styles.errorMessage}>
              {forgotForm.formState.errors.email.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={forgotForm.formState.isSubmitting}
        >
          {forgotForm.formState.isSubmitting ? "Enviando..." : "Enviar link de recuperação"}
        </button>
      </form>
    );
  }

  return (
    <form className={styles.form} onSubmit={loginForm.handleSubmit(onLoginSubmit)}>
      {apiError && (
        <div className={styles.errorMessage} style={{ marginBottom: "12px", fontSize: "0.875rem" }}>
          ⚠️ {apiError}
        </div>
      )}

      <div className={styles.inputGroup}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="Digite seu email"
          className={`${styles.input} ${loginForm.formState.errors.email ? styles.inputError : ""}`}
          {...loginForm.register("email")}
        />
        {loginForm.formState.errors.email && (
          <span className={styles.errorMessage}>
            {loginForm.formState.errors.email.message}
          </span>
        )}
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="password" className={styles.label}>
          Senha
        </label>
        <div className={styles.passwordWrapper}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Digite sua senha"
            className={`${styles.input} ${loginForm.formState.errors.password ? styles.inputError : ""}`}
            {...loginForm.register("password")}
          />
          <button
            type="button"
            className={styles.togglePasswordBtn}
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Alternar visibilidade da senha"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {loginForm.formState.errors.password && (
          <span className={styles.errorMessage}>
            {loginForm.formState.errors.password.message}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.forgotPassword}
          onClick={() => {
            setMode("forgot-password");
            setApiError(null);
          }}
          style={{ border: "none", background: "none", cursor: "pointer", padding: 0 }}
        >
          Esqueceu a senha?
        </button>
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={loginForm.formState.isSubmitting}
      >
        {loginForm.formState.isSubmitting ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
