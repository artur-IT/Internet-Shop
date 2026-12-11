import styles from "../../pages/Cart/Cart.module.css"
import { CloseIcon, ProductGlyph } from "../Icons"
import { formatPrice } from '../../catalog';
import { useCart } from '../../context/CartContext';

type Props = {
  index: number,
  name: string,
  price: number,
  productId: string,
  quantity: number,
  totalPrice: number,
  onRemove: (id: string) => void
  calculateProductPrice: (a: number, b: number) => void
}

export default function CartItem({ index, name, price, quantity, productId, calculateProductPrice, onRemove }: Props) {

  const handlePrice = (value: number) => {
    const newQuantity = Number(value)
    calculateProductPrice(newQuantity, index)
  }

  return (
    <article className={styles.item} key={index}>
      <div className={styles.itemMedia} aria-hidden="true">
        {/* <ProductGlyph icon={product.icon} size={48} /> */}
      </div>

      <div className={styles.itemBody}>
        <p className={styles.itemBrand}>{name}</p>
        <h3 className={styles.itemTitle}>
          {/* <a href={`/categories/${product.slug}`}>{name}</a> */}
        </h3>
        <p className={styles.itemMeta}>Cena: {price} zł</p>
        <p className={styles.itemStock}>
          <span className={styles.dot} aria-hidden="true" /> Dostępny, wysyłka 24 h
        </p>
      </div>

      <div className={styles.qty}>
        <label className={styles.qtyLabel} htmlFor={`qty-${quantity}`}>
          Ilość
        </label>
        <div className={styles.stepper}>
          <button
            type="button"
            className={styles.step}
            onClick={() => handlePrice(quantity - 1)}
            aria-label={`Zmniejsz ilość: ${name}`}
            disabled={quantity < 1}
          >
            −
          </button>
          <input
            id={`qty-${quantity}`}
            className={styles.qtyInput}
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) => {
              const next = Number(e.target.value);
              handlePrice(next)
            }}
          />
          <button
            type="button"
            className={styles.step}
            onClick={() => handlePrice(quantity + 1)}
            aria-label={`Zwiększ ilość: ${name}`}
            disabled={quantity > 9}
          >
            +
          </button>
        </div>
      </div>

      <p className={styles.itemPrice}>{formatPrice(price * quantity)}</p>

      <button
        type="button"
        className={styles.remove}
        onClick={() => onRemove(productId)}
        aria-label={`Usuń z koszyka: ${name}`}
      >
        <CloseIcon size={16} />
      </button>
    </article>
  )
}

