"use client";

import { useState } from "react";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { IntroAnimation } from "@/features/auth/components/IntroAnimation";
import { Logo } from "@/features/ui/components/Logo";
import styles from "./page.module.css";

type Step = "animating" | "login";

export default function AdminLoginPage() {
  const [step, setStep] = useState<Step>("animating");

  const handleAnimationComplete = () => {
    setStep("login");
  };

  return (
    <>
      {step === "animating" && (
        <IntroAnimation onComplete={handleAnimationComplete} />
      )}

      {step === "login" && (
        <div className={`${styles.loginPage} ${styles.fadeIn}`}>
          <div className={styles.imageColumn}>
            <div className={styles.imageOverlay} />
            <img
              src="/background-home.png"
              alt="Águia de Fogo"
              className={styles.bgImage}
            />
            <div className={styles.branding}>
              <Logo height={72} />
              <p className={styles.logoSub}>Painel Administrativo</p>
            </div>
          </div>

          <div className={styles.formColumn}>
            <div className={styles.formWrapper}>
              <div className={styles.formHeader}>
                <h2 className={styles.title}>Entrar</h2>
                <p className={styles.subtitle}>
                  Bem-vindo de volta ao Fogos Águia
                </p>
              </div>
              <LoginForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
