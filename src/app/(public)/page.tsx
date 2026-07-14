"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IntroAnimation } from "@/features/auth/components/IntroAnimation";
import Image from "next/image";
import styles from "./page.module.css";

export default function HomePage() {
  const router = useRouter();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleEnterCatalog = () => {
    setIsAnimating(true);
  };

  const handleAnimationComplete = () => {
    router.push("/catalogo");
  };

  const tickerItems = [
    "⚡ FOGOS PREMIUM",
    "QUALIDADE PROFISSIONAL",
    "ENTREGA RÁPIDA",
    "⚡ FOGOS PREMIUM",
    "QUALIDADE PROFISSIONAL",
    "ENTREGA RÁPIDA",
    "⚡ FOGOS PREMIUM",
    "QUALIDADE PROFISSIONAL",
    "ENTREGA RÁPIDA",
    "⚡ FOGOS PREMIUM",
    "QUALIDADE PROFISSIONAL",
    "ENTREGA RÁPIDA",
  ];

  return (
    <>
      <div className={`${styles.landingContainer} ${isAnimating ? styles.fadeOutContent : ""}`}>
        <div className={styles.eagleWrapper}>
          <Image
            src="/background-home.png"
            alt=""
            fill
            className={styles.eagleImage}
            priority
            aria-hidden="true"
          />
        </div>
        <div className={styles.overlay} />

        <div className={styles.heroInner}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>— CATÁLOGO PREMIUM 2026</p>

            <h1 className={styles.title}>
              <span className={styles.titleLine1}>ILUMINE</span>
              <span className={styles.titleLine2}>O CÉU.</span>
            </h1>

            <p className={styles.subtitle}>
              Fogos de artifício premium para momentos que merecem ser
              eternizados.
            </p>

            <div className={styles.ctaGroup}>
              <button
                id="btn-ver-colecao"
                className={styles.enterButton}
                onClick={handleEnterCatalog}
              >
                Ver Produtos →
              </button>
            </div>
          </div>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>8+</span>
              <span className={styles.statLabel}>PRODUTOS</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>TIPOS</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>PREMIUM</span>
            </div>
          </div>
        </div>

        <div className={styles.ticker} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {tickerItems.map((item, i) => (
              <span key={i} className={styles.tickerItem}>
                {item}
              </span>
            ))}
          </div>
          <div className={styles.tickerTrack} aria-hidden="true">
            {tickerItems.map((item, i) => (
              <span key={`dup-${i}`} className={styles.tickerItem}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {isAnimating && (
        <IntroAnimation onComplete={handleAnimationComplete} lightMode />
      )}
    </>
  );
}
