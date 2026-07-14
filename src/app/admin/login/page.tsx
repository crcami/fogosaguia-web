"use client";

import { useState } from "react";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { IntroAnimation } from "@/features/auth/components/IntroAnimation";
import { Logo } from "@/features/ui/components/Logo";
import styles from "./page.module.css";

type Step = "animating" | "login";

export default function AdminLoginPage() {
  const [step, setStep] = useState<Step>("animating");
  const [cardMousePos, setCardMousePos] = useState({ x: 0, y: 0 });

  const handleAnimationComplete = () => {
    setStep("login");
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCardMousePos({ x, y });
  };

  return (
    <>
      {step === "animating" && (
        <IntroAnimation onComplete={handleAnimationComplete} />
      )}

      {step === "login" && (
        <div className={`${styles.loginPage} ${styles.fadeIn}`}>
          {/* Imagem de login inteira cobrindo o fundo e mesclada */}
          <div className={styles.bgWrapper}>
            <img
              src="/background-login.png"
              alt=""
              className={styles.bgImage}
              aria-hidden="true"
            />
            <div className={styles.bgOverlay} />
          </div>

          {/* Lado direito onde o card de login fica posicionado */}
          <div className={styles.formColumn}>
            <div className={styles.loginContent}>
              {/* Card de login com efeito de pavio nas bordas e hover no Painel Administrativo */}
              <div
                className={styles.cardBorder}
                onMouseMove={handleCardMouseMove}
                style={{
                  "--mouse-x": `${cardMousePos.x}px`,
                  "--mouse-y": `${cardMousePos.y}px`,
                } as React.CSSProperties}
              >
                <div className={styles.formWrapper}>
                  <div className={styles.formHeader}>
                    {/* Logo em destaque inserida na parte superior de dentro do card */}
                    <div className={styles.logoContainer}>
                      <Logo height={80} />
                    </div>

                    {/* Texto "PAINEL ADMINISTRATIVO" menorzinho com brilho interativo */}
                    <span className={styles.logoSub}>
                      Painel Administrativo
                    </span>

                    {/* Título principal do card */}
                    <h2 className={styles.title}>Bem-vindo de volta</h2>
                  </div>
                  <LoginForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
