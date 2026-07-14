"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ProductCard,
  Product,
} from "@/features/products/components/ProductCard";
import {
  Sparkles,
  Flame,
  Package,
  Star,
  Grid3X3,
  ChevronDown,
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "KIT FOGUETES ESTELARES",
    price: 150.0,
    imageUrl:
      "https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?q=80&w=600&auto=format&fit=crop",
    category: "Kits",
    details: "24 TIROS // 90s",
  },
  {
    id: 2,
    name: "BATERIA 100 TIROS COLORIDOS",
    price: 450.0,
    imageUrl:
      "https://images.unsplash.com/photo-1507151058143-080c325f6f36?q=80&w=600&auto=format&fit=crop",
    category: "Baterias",
    details: "100 TIROS // 4min",
  },
  {
    id: 3,
    name: "FOGUETE ÁGUIA DE FOGO",
    price: 85.0,
    imageUrl:
      "https://images.unsplash.com/photo-1531266752426-aad472b7bbf4?q=80&w=600&auto=format&fit=crop",
    category: "Lançamentos",
    details: "1 TIROS // 15s",
  },
  {
    id: 4,
    name: "KIT CHUVA DE OURO",
    price: 210.0,
    imageUrl:
      "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?q=80&w=600&auto=format&fit=crop",
    category: "Kits",
    details: "36 TIROS // 2min",
  },
  {
    id: 5,
    name: "BATERIA ESTRELAR PRO",
    price: 320.0,
    imageUrl:
      "https://images.unsplash.com/photo-1489914099268-1dad649b76f2?q=80&w=600&auto=format&fit=crop",
    category: "Baterias",
    details: "60 TIROS // 3min",
  },
  {
    id: 6,
    name: "LANÇADOR COMETA AZUL",
    price: 125.0,
    imageUrl:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=600&auto=format&fit=crop",
    category: "Lançamentos",
    details: "3 TIROS // 20s",
  },
  {
    id: 7,
    name: "VULCÃO DOURADO PREMIUM",
    price: 175.0,
    imageUrl:
      "https://images.unsplash.com/photo-1496307653780-3aee777d0205?q=80&w=600&auto=format&fit=crop",
    category: "Lançamentos",
    details: "8 TIROS // 45s",
  },
  {
    id: 8,
    name: "KIT EXPLOSÃO COLORIDA",
    price: 390.0,
    imageUrl:
      "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?q=80&w=600&auto=format&fit=crop",
    category: "Kits",
    details: "72 TIROS // 5min",
  },
];

const CATEGORIES = [
  { key: "Todos", label: "TODOS", icon: Grid3X3 },
  { key: "Kits", label: "KITS", icon: Package },
  { key: "Baterias", label: "BATERIAS", icon: Flame },
  { key: "Lançamentos", label: "LANÇAMENTOS", icon: Star },
];

const PRICE_FILTERS = [
  { key: "all", label: "TODOS OS PREÇOS" },
  { key: "under-150", label: "ATÉ R$ 150" },
  { key: "150-300", label: "R$ 150 A R$ 300" },
  { key: "over-300", label: "MAIS DE R$ 300" },
];

function CatalogoContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [priceFilter, setPriceFilter] = useState("all");
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);

  const filtered = MOCK_PRODUCTS.filter((p) => {
    const matchesCategory =
      activeCategory === "Todos" ||
      p.category.toLowerCase() === activeCategory.toLowerCase();

    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());

    let matchesPrice = true;
    if (priceFilter === "under-150") matchesPrice = p.price <= 150;
    else if (priceFilter === "150-300")
      matchesPrice = p.price > 150 && p.price <= 300;
    else if (priceFilter === "over-300") matchesPrice = p.price > 300;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  const getPriceLabel = () => {
    return (
      PRICE_FILTERS.find((f) => f.key === priceFilter)?.label ||
      "TODOS OS PREÇOS"
    );
  };

  return (
    <div className={styles.container}>
      {search && (
        <div className={styles.searchResultsInfo}>
          Resultados para busca:{" "}
          <span className={styles.searchQuery}>"{search}"</span>
        </div>
      )}

      <div className={styles.controlsRow}>
        <nav className={styles.categoryNav} aria-label="Filtrar por categoria">
          {CATEGORIES.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              className={`${styles.categoryPill} ${activeCategory === key ? styles.categoryPillActive : ""}`}
              onClick={() => setActiveCategory(key)}
              aria-pressed={activeCategory === key}
            >
              <Icon size={14} className={styles.iconMargin} />
              {label}
            </button>
          ))}

          <div className={styles.dropdownContainer}>
            <button
              className={styles.dropdownBtn}
              onClick={() => setShowPriceDropdown(!showPriceDropdown)}
            >
              <Grid3X3 size={14} className={styles.iconMargin} />
              {getPriceLabel()}
              <ChevronDown size={14} className={styles.chevronIcon} />
            </button>

            {showPriceDropdown && (
              <div className={styles.dropdownMenu}>
                {PRICE_FILTERS.map((filter) => (
                  <button
                    key={filter.key}
                    className={`${styles.dropdownItem} ${priceFilter === filter.key ? styles.dropdownItemActive : ""}`}
                    onClick={() => {
                      setPriceFilter(filter.key);
                      setShowPriceDropdown(false);
                    }}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className={styles.registryCount}>
          [{filtered.length} REGISTROS]
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={styles.empty}>
          <Sparkles size={48} className={styles.emptyIcon} />
          <p>Nenhum produto encontrado correspondente aos filtros.</p>
        </div>
      )}
    </div>
  );
}

export default function CatalogoPage() {
  return (
    <Suspense
      fallback={
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner} />
          <p>CARREGANDO CATÁLOGO...</p>
        </div>
      }
    >
      <CatalogoContent />
    </Suspense>
  );
}
