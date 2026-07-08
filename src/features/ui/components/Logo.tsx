import Image from "next/image";
import styles from "./Logo.module.css";

interface LogoProps {
  height?: number;
  className?: string;
}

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
