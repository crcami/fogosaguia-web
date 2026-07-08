"use client";

import { useState } from "react";
import { ProductCard, Product } from "@/features/products/components/ProductCard";
import { Sparkles, Flame, Package, Star, Grid3X3 } from "lucide-react";
import styles from "./page.module.css";

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Kit Foguetes Estelares",
    price: 150.0,
    imageUrl: "https://placehold.co/480x360/1a1a1e/EA580C?text=Foguetes+Estelares",
    category: "Kits",
  },
  {
    id: 2,
    name: "Bateria 100 Tiros Coloridos",
    price: 450.0,
    imageUrl: "https://placehold.co/480x360/1a1a1e/F59E0B?text=Bateria+100+Tiros",
    category: "Baterias",
  },
  {
    id: 3,
    name: "Foguete Águia de Fogo",
    price: 85.0,
    imageUrl: "https://placehold.co/480x360/1a1a1e/FB923C?text=Aguia+de+Fogo",
    category: "Lançamentos",
  },
  {
    id: 4,
    name: "Kit Chuva de Ouro",
    price: 210.0,
    imageUrl: "https://placehold.co/480x360/1a1a1e/FCD34D?text=Chuva+de+Ouro",
    category: "Kits",
  },
  {
    id: 5,
    name: "Baterias Noturnas Premium",
    price: 380.0,
    imageUrl: "https://placehold.co/480x360/1a1a1e/EA580C?text=Baterias+Noturnas",
    category: "Baterias",
  },
  {
    id: 6,
    name: "Chuveiro Dourado Grande",
    price: 95.0,
    imageUrl: "https://placehold.co/480x360/1a1a1e/F59E0B?text=Chuveiro+Dourado",
    category: "Lançamentos",
  },
];

const CATEGORIES = [
  { key: "Todos", label: "Todos", icon: Grid3X3 },
  { key: "Kits", label: "Kits", icon: Package },
  { key: "Baterias", label: "Baterias", icon: Flame },
  { key: "Lançamentos", label: "Lançamentos", icon: Sparkles },
];

export default function CatalogoPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered =
    activeCategory === "Todos"
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className={styles.container}>
      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className={styles.headerBadge}>
          <Star size={14} strokeWidth={2} />
          Catálogo Premium
        </div>
        <h1 className={styles.title}>
          Nossa <span className={styles.highlight}>Coleção</span>
        </h1>
        <p className={styles.subtitle}>
          Explore fogos de artifício premium para tornar cada momento inesquecível.
        </p>
      </header>

      {/* Category Navigation */}
      <nav className={styles.categoryNav} aria-label="Filtrar por categoria">
        <div className={styles.categoryScroll}>
          {CATEGORIES.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              className={`${styles.categoryPill} ${activeCategory === key ? styles.categoryPillActive : ""}`}
              onClick={() => setActiveCategory(key)}
              aria-pressed={activeCategory === key}
            >
              <Icon size={16} strokeWidth={2} />
              {label}
              {key !== "Todos" && (
                <span className={styles.pillCount}>
                  {MOCK_PRODUCTS.filter((p) => p.category === key).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Products Grid */}
      <div className={styles.grid}>
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={styles.empty}>
          <Sparkles size={48} className={styles.emptyIcon} />
          <p>Nenhum produto encontrado nessa categoria.</p>
        </div>
      )}
    </div>
  );
}
