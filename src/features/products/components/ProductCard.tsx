import { ShoppingBag } from "lucide-react";
import styles from "./ProductCard.module.css";

export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        <span className={styles.categoryBadge}>{product.category}</span>
        <div className={styles.imageOverlay} />
      </div>

      <div className={styles.infoContainer}>
        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.footer}>
          <p className={styles.price}>{formattedPrice}</p>
          <button className={styles.buyButton} aria-label={`Ver detalhes de ${product.name}`}>
            <ShoppingBag size={16} strokeWidth={2} />
            Ver Detalhes
          </button>
        </div>
      </div>
    </article>
  );
}
