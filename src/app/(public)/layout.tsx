"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/features/ui/components/Logo";
import { ShoppingCart, Menu, X } from "lucide-react";
import styles from "./layout.module.css";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className={styles.publicLayout}>
      <header
        className={`${styles.header} ${isMobileMenuOpen ? styles.headerOpen : ""}`}
      >
        <div className={styles.headerContent}>
          <Link
            href="/"
            className={styles.logoLink}
            aria-label="Fogos Águia — Início"
          >
            <Logo height={isHome ? 80 : 64} />
          </Link>
          <nav className={styles.nav} aria-label="Navegação principal">
            <Link href="/catalogo" className={styles.navLink}>
              Catálogo
            </Link>
            <Link href="#" className={styles.navLink}>
              Kits
            </Link>
            <Link href="#" className={styles.navLink}>
              Contato
            </Link>
          </nav>

          <div className={styles.headerActions}>
            {!isHome && (
              <button
                className={`${styles.cartBtn} ${styles.desktopOnly}`}
                aria-label="Carrinho"
              >
                <ShoppingCart size={16} strokeWidth={2.5} />
                Carrinho
              </button>
            )}

            <button
              className={styles.mobileMenuBtn}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <nav className={styles.mobileNav}>
            <Link
              href="/catalogo"
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Catálogo
            </Link>
            <Link
              href="#"
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Kits
            </Link>
            <Link
              href="#"
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contato
            </Link>
          </nav>
          {!isHome && (
            <button className={styles.mobileCartBtn} aria-label="Carrinho">
              <ShoppingCart size={18} strokeWidth={2.5} />
              Carrinho
            </button>
          )}
        </div>
      )}

      <main className={styles.mainContent}>{children}</main>

      <footer className={`${styles.footer} ${isHome ? styles.footerHome : ""}`}>
        <div
          className={`${styles.footerContent} ${isHome ? styles.footerContentCenter : ""}`}
        >
          {!isHome && <Logo height={48} />}
          <p className={styles.footerCopy}>
            &copy; {new Date().getFullYear()} Fogos Águia. Todos os direitos
            reservados.
          </p>
          {!isHome && (
            <nav className={styles.footerNav}>
              <Link href="/catalogo" className={styles.footerNavLink}>
                Catálogo
              </Link>
              <Link href="#" className={styles.footerNavLink}>
                Kits
              </Link>
              <Link href="#" className={styles.footerNavLink}>
                Contato
              </Link>
            </nav>
          )}
        </div>
      </footer>
    </div>
  );
}
