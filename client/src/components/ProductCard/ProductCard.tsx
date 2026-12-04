import { CartIcon, ProductGlyph } from '../Icons';
import { formatPrice } from '../../catalog';
import type { Product } from '../../catalog';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
  layout?: 'grid' | 'row';
};

export function ProductCard({ product, onAdd, layout = 'grid' }: ProductCardProps) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <article className={`${styles.card} ${layout === 'row' ? styles.row : ''}`}>
      <div className={styles.media}>
        <span className={styles.glyph} aria-hidden="true">
          <ProductGlyph icon={product.icon} size={64} />
        </span>
        {discount ? <span className={styles.badge}>-{discount}%</span> : null}
      </div>

      <div className={styles.body}>
        <p className={styles.brand}>{product.brand}</p>
        <h3 className={styles.title}>
          <a href={`#/produkt/${product.slug}`} className={styles.titleLink}>
            {product.name}
          </a>
        </h3>
        <p className={styles.short}>{product.short}</p>

        <p className={styles.rating}>
          <span aria-hidden="true" className={styles.stars}>
            ★
          </span>
          <span>
            {product.rating.toFixed(1)}
            <span className={styles.reviews}> ({product.reviews} opinii)</span>
          </span>
        </p>

        <div className={styles.footer}>
          <p className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.oldPrice ? (
              <s className={styles.oldPrice}>{formatPrice(product.oldPrice)}</s>
            ) : null}
          </p>

          <button
            type="button"
            className={styles.add}
            onClick={() => onAdd(product)}
            aria-label={`Dodaj do koszyka: ${product.name}`}
          >
            <CartIcon size={18} />
            <span className={styles.addText}>Do koszyka</span>
          </button>
        </div>
      </div>
    </article>
  );
}
