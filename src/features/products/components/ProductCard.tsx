import styles from "./ProductCard.module.css";

export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  details: string;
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
        <div className={styles.categoryBadge}>
          <span className={styles.badgeLine} />
          <span className={styles.badgeText}>
            {product.category.toUpperCase()}
          </span>
        </div>
        <div className={styles.imageOverlay} />
      </div>

      <div className={styles.infoContainer}>
        <h3 className={styles.name}>{product.name.toUpperCase()}</h3>
        <p className={styles.details}>{product.details}</p>

        <div className={styles.footer}>
          <p className={styles.price}>{formattedPrice}</p>
          <button
            className={styles.buyButton}
            aria-label={`Comprar ${product.name}`}
          >
            <span className={styles.bracket}>[</span>
            <span className={styles.btnText}>COMPRAR</span>
            <span className={styles.bracket}>]</span>
          </button>
        </div>
      </div>
    </article>
  );
}
