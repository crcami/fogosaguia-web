"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, CheckCircle, XCircle } from "lucide-react";
import { authService } from "@/features/auth/services/authService";
import { Logo } from "@/features/ui/components/Logo";
import loginStyles from "../login/page.module.css";
import formStyles from "@/features/auth/components/LoginForm.module.css";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres."),
    confirmPassword: z.string().min(6, "A confirmação deve ter no mínimo 6 caracteres."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

function ResetPasswordFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [isValidating, setIsValidating] = useState(true);
  const [isTokenValid, setIsTokenValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  // Valida o token ao montar a página
  useEffect(() => {
    if (!token) {
      setIsTokenValid(false);
      setIsValidating(false);
      return;
    }

    authService
      .validateToken(token)
      .then((isValid) => {
        setIsTokenValid(isValid);
      })
      .catch(() => {
        setIsTokenValid(false);
      })
      .finally(() => {
        setIsValidating(false);
      });
  }, [token]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) return;
    setApiError(null);
    try {
      await authService.resetPassword({
        token,
        newPassword: data.password,
      });
      setSuccess(true);
    } catch (err: any) {
      setApiError(err.message || "Erro ao redefinir a senha. O token pode ter expirado.");
    }
  };

  if (isValidating) {
    return (
      <div style={{ textAlign: "center", color: "#fff", padding: "20px 0" }}>
        <p>Validando token de recuperação...</p>
      </div>
    );
  }

  if (!token || !isTokenValid) {
    return (
      <div className={formStyles.form} style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <XCircle size={48} color="#EF4444" />
        </div>
        <h3 style={{ fontSize: "1.25rem", color: "#fff", marginBottom: "8px", fontWeight: 700 }}>
          Token Inválido ou Expirado
        </h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9375rem", marginBottom: "24px" }}>
          Este link de recuperação de senha não é mais válido ou já expirou (limite de 15 minutos). Por favor, solicite um novo link de recuperação.
        </p>
        <button
          type="button"
          className={formStyles.submitButton}
          onClick={() => router.push("/admin/login")}
        >
          Voltar para o Login
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className={formStyles.form} style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <CheckCircle size={48} color="#10B981" />
        </div>
        <h3 style={{ fontSize: "1.25rem", color: "#fff", marginBottom: "8px", fontWeight: 700 }}>
          Senha Redefinida!
        </h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9375rem", marginBottom: "24px" }}>
          Sua senha administrativa foi atualizada com sucesso. Agora você já pode entrar com suas novas credenciais.
        </p>
        <button
          type="button"
          className={formStyles.submitButton}
          onClick={() => router.push("/admin/login")}
        >
          Ir para o Login
        </button>
      </div>
    );
  }

  return (
    <form className={formStyles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={loginStyles.formHeader}>
        <h2 className={loginStyles.title} style={{ fontSize: "1.75rem" }}>Nova Senha</h2>
        <p className={loginStyles.subtitle}>Escolha uma nova senha administrativa para sua conta</p>
      </div>

      {apiError && (
        <div className={formStyles.errorMessage} style={{ marginBottom: "12px", fontSize: "0.875rem" }}>
          ⚠️ {apiError}
        </div>
      )}

      <div className={formStyles.inputGroup}>
        <label htmlFor="password" className={formStyles.label}>
          Nova Senha
        </label>
        <div className={formStyles.passwordWrapper}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Digite sua nova senha"
            className={`${formStyles.input} ${errors.password ? formStyles.inputError : ""}`}
            {...register("password")}
          />
          <button
            type="button"
            className={formStyles.togglePasswordBtn}
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Alternar visibilidade da senha"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.password && (
          <span className={formStyles.errorMessage}>{errors.password.message}</span>
        )}
      </div>

      <div className={formStyles.inputGroup}>
        <label htmlFor="confirmPassword" className={formStyles.label}>
          Confirmar Nova Senha
        </label>
        <div className={formStyles.passwordWrapper}>
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirme sua nova senha"
            className={`${formStyles.input} ${errors.confirmPassword ? formStyles.inputError : ""}`}
            {...register("confirmPassword")}
          />
          <button
            type="button"
            className={formStyles.togglePasswordBtn}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label="Alternar visibilidade da senha"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <span className={formStyles.errorMessage}>{errors.confirmPassword.message}</span>
        )}
      </div>

      <button
        type="submit"
        className={formStyles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Salvando..." : "Redefinir Senha"}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className={`${loginStyles.loginPage} ${loginStyles.fadeIn}`}>
      <div className={loginStyles.imageColumn}>
        <div className={loginStyles.imageOverlay} />
        <img
          src="/background-home.png"
          alt="Águia de Fogo"
          className={loginStyles.bgImage}
        />
        <div className={loginStyles.branding}>
          <Logo height={72} />
          <p className={loginStyles.logoSub}>Painel Administrativo</p>
        </div>
      </div>

      <div className={loginStyles.formColumn}>
        <div className={loginStyles.formWrapper}>
          <Suspense fallback={
            <div style={{ textAlign: "center", color: "#fff" }}>
              <p>Carregando...</p>
            </div>
          }>
            <ResetPasswordFormContent />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
