"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/features/ui/components/Logo";
import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import styles from "./layout.module.css";

const WhatsAppIcon = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    {...props}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.706 1.463h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const InstagramIcon = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Secret admin redirect via Ctrl + Shift + A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        router.push("/admin/login");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      router.push(`/catalogo?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSearchIconClick = () => {
    if (!isSearchExpanded) {
      setIsSearchExpanded(true);
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    } else {
      if (searchQuery.trim() !== "") {
        router.push(`/catalogo?search=${encodeURIComponent(searchQuery)}`);
      } else {
        setIsSearchExpanded(false);
      }
    }
  };

  const handleSearchBlur = () => {
    if (searchQuery.trim() === "") {
      setIsSearchExpanded(false);
    }
  };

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
            {!isHome && (
              <div
                className={`${styles.searchContainer} ${
                  isSearchExpanded ? styles.searchExpanded : ""
                }`}
              >
                <button
                  onClick={handleSearchIconClick}
                  className={styles.searchIconBtn}
                  aria-label="Buscar"
                >
                  <Search size={16} />
                </button>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="BUSCAR PRODUTOS..."
                  className={styles.searchInput}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  onBlur={handleSearchBlur}
                />
                <span className={styles.tooltip}>PESQUISAR PRODUTO</span>
              </div>
            )}
          </nav>

          <div className={styles.headerActions}>
            {!isHome && (
              <>
                <Link
                  href="/admin/login"
                  className={`${styles.iconBtn} ${styles.desktopOnly}`}
                  aria-label="Área do Lojista"
                  title="Painel Administrativo"
                >
                  <User size={16} strokeWidth={2.5} />
                </Link>
                <button
                  className={`${styles.cartBtn} ${styles.desktopOnly}`}
                  aria-label="Carrinho"
                >
                  <ShoppingCart size={16} strokeWidth={2.5} />
                  Carrinho
                </button>
              </>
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
          {!isHome && (
            <div className={styles.mobileSearchContainer}>
              <Search size={18} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="BUSCAR PRODUTOS..."
                className={styles.mobileSearchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearchIconClick();
                    setIsMobileMenuOpen(false);
                  }
                }}
              />
            </div>
          )}
          <nav className={styles.mobileNav}>
            <Link
              href="#"
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contato
            </Link>
            <Link
              href="/admin/login"
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Área do Lojista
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
          <p
            className={styles.footerCopy}
            onDoubleClick={() => router.push("/admin/login")}
            style={{ cursor: "default" }}
            title="Acesso Administrativo Oculto (Duplo Clique)"
          >
            &copy; {new Date().getFullYear()} Fogos Águia. Todos os direitos
            reservados.
          </p>
          {!isHome && (
            <nav className={styles.footerNav}>
              <div className={styles.footerIconWrapper}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerIconLink}
                  aria-label="Instagram"
                >
                  <InstagramIcon size={20} />
                </a>
                <span className={`${styles.footerTooltip} ${styles.instagramTooltip}`}>
                  INSTAGRAM
                </span>
              </div>
              <div className={styles.footerIconWrapper}>
                <a
                  href="https://wa.me/55XXXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerIconLink}
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon size={20} />
                </a>
                <span className={`${styles.footerTooltip} ${styles.whatsappTooltip}`}>
                  CONTATO
                </span>
              </div>
            </nav>
          )}
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      {!isHome && (
        <a
          href="https://wa.me/55XXXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.floatWhatsApp}
          aria-label="Fale conosco no WhatsApp"
        >
          <span className={styles.floatTooltip}>Fale conosco no WhatsApp</span>
          <WhatsAppIcon size={24} />
        </a>
      )}
    </div>
  );
}
