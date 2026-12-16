import {useEffect, useState} from 'react';
import {Button, ButtonLink} from '../../components/Button/Button';
import {PageHeader} from '../../components/PageHeader/PageHeader';
import {CartIcon, ProductGlyph} from '../../components/Icons';
import styles from './ProductPage.module.css';
import {useParams} from 'react-router-dom';
import NotFound from '../../components/NotFound';
import {useCart} from '../../context/CartContext';
import type {Product} from '../../types/types';
import {useToast} from '../../components/Toast/ToastProvider';

const specs = [
  ['Procesor', 'AMD Ryzen 5 7530U'],
  ['Pamięć RAM', '16 GB DDR4 3200 MHz'],
  ['Dysk', '512 GB SSD NVMe'],
  ['Ekran', '15,6" IPS, 1920 × 1080, 300 nitów'],
  ['Grafika', 'AMD Radeon Graphics'],
  ['Gwarancja', '24 miesiące (producent)'],
];

export default function ProductPage() {
  const {dispatch} = useCart();
  const {categorySlug, prodSlug, subSlug} = useParams();
  const [error, setError] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const {push} = useToast();

  const [quantity, setQuantity] = useState(1);
  const [thumb, setThumb] = useState(0);

  const confirmAdd = () => {
    if (!product) return;
    const productToCart = {
      id: product?.id,
      name: product?.name,
      price: product?.price,
      icon: product?.icon,
      quantity: quantity,
      totalPrice: quantity * product?.price,
    };
    dispatch({type: 'ADD_ITEM', payload: productToCart});
    push('Dadano do koszyka.', 'info');
  };

  useEffect(() => {
    fetch(`http://localhost:3001/api/products/${prodSlug}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then((data: Product) => setProduct(data))
      .catch(err => {
        setError(true);
        console.log(err);
      });
  }, [prodSlug]);

  if (error) return <NotFound info="Nie ma takiego produktu." />;
  if (!product) return <p>Wczytywanie...</p>;

  return (
    <div className={styles.page}>
      <PageHeader
        crumbs={[
          {label: 'Strona główna', href: '/'},
          {label: categorySlug as string, href: `/category/${categorySlug}`},
          {label: subSlug as string},
        ]}
      />

      <div className={styles.top}>
        <section className={styles.gallery} aria-label="Zdjęcia produktu">
          <div className={styles.stage}>
            <ProductGlyph icon={product.icon} size={168} />
            <p className={styles.stageCaption}>Widok {thumb + 1} z 3</p>
          </div>

          <div className={styles.thumbs}>
            {[0, 1, 2].map(index => (
              <button
                key={index}
                type="button"
                className={`${styles.thumb} ${thumb === index ? styles.thumbActive : ''}`}
                onClick={() => setThumb(index)}
                aria-label={`Pokaż widok ${index + 1}`}
                aria-pressed={thumb === index}
              >
                <ProductGlyph icon={product.icon} size={40} />
              </button>
            ))}
          </div>
        </section>
        <section className={styles.buyBox} aria-labelledby="buy-title">
          <h2 className={styles.title} id="buy-title">
            {product.name}
          </h2>

          <p className={styles.rating}>
            <span aria-hidden="true" className={styles.stars}>
              ★
            </span>
            {product.rating.toFixed(1)} /
            <a href="#/opinions" className={styles.reviewsLink}>
              {product.reviews} opinii
            </a>
          </p>

          <div className={styles.priceBox}>
            <span className={styles.price}>{product.price} zł</span>
            <span className={styles.vat}>cena z VAT</span>
          </div>

          <p className={styles.stock}>
            <span className={styles.dot} aria-hidden="true" />W magazynie ·
            wysyłka dziś do 15:00
          </p>

          <div className={styles.qty}>
            <label className={styles.qtyLabel} htmlFor="modal-qty">
              Ilość
            </label>
            <select
              id="modal-qty"
              className={styles.qtySelect}
              value={quantity}
              onChange={e => setQuantity(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map(value => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.actions}>
            <Button
              onClick={() => confirmAdd()}
              icon={<CartIcon size={18} />}
              block
            >
              Dodaj do koszyka
            </Button>
            <ButtonLink href="/cart" variant="secondary" block>
              Przejdź do koszyka
            </ButtonLink>
          </div>

          <ul className={styles.perks}>
            <li>Darmowa dostawa od 299 zł</li>
            <li>Zwrot do 30 dni bez podania przyczyny</li>
            <li>Gwarancja 24 miesiące</li>
          </ul>
        </section>{' '}
        <section className={styles.panel} aria-labelledby="desc-title">
          <h2 className={styles.panelTitle} id="desc-title">
            Opis
          </h2>
          <p className={styles.text}>{product.description}</p>
        </section>
      </div>

      <div className={styles.details}>
        <section className={styles.panel} aria-labelledby="specs-title">
          <h2 className={styles.panelTitle} id="specs-title">
            Specyfikacja
          </h2>
          <table className={styles.table}>
            <caption className="visually-hidden">
              Dane techniczne produktu {product.name}
            </caption>
            <tbody>
              {specs.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
