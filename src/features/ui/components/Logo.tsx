import Image from "next/image";
import styles from "./Logo.module.css";

interface LogoProps {
  /** Height in px — width scales proportionally */
  height?: number;
  className?: string;
}

/**
 * Renders the Fogos Aguia brand logo (eagle head + name).
 * The image has a white background, so we use mix-blend-mode: multiply
 * in dark mode and normal in light mode so it integrates naturally.
 */
export function Logo({ height = 56, className }: LogoProps) {
  return (
    <div className={`${styles.logoWrapper} ${className ?? ""}`}>
      <Image
        src="/logo-nome.png"
        alt="Fogos Águia"
        width={Math.round(height * 2.2)}
        height={height}
        className={styles.logoImage}
        priority
      />
    </div>
  );
}
