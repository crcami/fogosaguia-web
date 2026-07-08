"use client";

import { useTheme } from "@/features/theme/ThemeContext";
import { Sun, Moon } from "lucide-react";
import styles from "./ThemeToggle.module.css";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`${styles.toggle} ${className ?? ""}`}
      aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
      title={theme === "dark" ? "Tema claro" : "Tema escuro"}
    >
      <span className={styles.track}>
        <span className={styles.thumb}>
          {theme === "dark" ? (
            <Moon size={14} strokeWidth={2} />
          ) : (
            <Sun size={14} strokeWidth={2} />
          )}
        </span>
      </span>
    </button>
  );
}
