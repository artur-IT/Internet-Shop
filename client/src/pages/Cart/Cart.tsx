import {useEffect, useState} from 'react';
import type {CartItem as CartTypes} from '../../types/types';
import CartItem from '../../components/CartItem/CartItem';
import {PageHeader} from '../../components/PageHeader/PageHeader';
import styles from '../Cart/Cart.module.css';
import {EmptyState} from '../../components/EmptyState/EmptyState';
import {CartIcon} from '../../components/Icons';
import {Button, ButtonLink} from '../../components/Button/Button';
import {useToast} from '../../components/Toast/ToastProvider';
import {useCart} from '../../context/CartContext';

export default function Cart() {
  const {myCart, dispatch} = useCart();
  const [summary, setSummary] = useState<number>(0);

  const {push} = useToast();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);

  const discountPercent = 0.05;
  const discount = summary - summary * discountPercent;
  const freeShipping = 500;

  const calculateSum = () => {
    myCart.forEach(el => (el.totalPrice = el.quantity * el.price));
    const result = myCart.reduce(
      (accu, currenValue) => accu + currenValue.totalPrice,
      0,
    );
    setSummary(Number(result));
  };

  const calculateProductPrice = (newQuantity: number, position: number) => {
    myCart?.forEach((el: CartTypes, index: number) => {
      if (index === position) {
        el.quantity = newQuantity;
        el.totalPrice = el.price * el.quantity;
      }
    });
    calculateSum();
  };

  const shipping = summary >= freeShipping ? 0 : 15;

  // const saveOrdertoFile = async () => {
  //   let finallyCart: {}[] = []
  //   cart?.forEach(el => el.quantity !== 0 ? finallyCart.push(el) : null)

  //   await fetch('http://localhost:3001/api/orders', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       cart: finallyCart,
  //       cartValue: summary,
  //       orderDate: new Date().toLocaleString("pl-PL")
  //     })
  //   })
  //     .then((res) => {
  //       if (!res.ok) throw new Error("Order not saved!");
  //       return res.json();
  //     })
  //     .catch((err) => console.log("Błąd zapisu do pliku historii zamówień ", err))
  // }

  const saveCartLocalStorage = () => {
    let finallyCart: {}[] = [];
    myCart?.forEach(el => (el.quantity !== 0 ? finallyCart.push(el) : null));
    localStorage.setItem('cart', JSON.stringify(finallyCart));
  };

  const applyCode = (event: React.FormEvent) => {
    event.preventDefault();
    if (code.trim().toUpperCase() === 'COMPX15') {
      setApplied(true);
      push('Kod COMPX15 zastosowany — 5% zniżki.', 'success');
    } else {
      push('Ten kod nie jest aktywny. Sprawdź pisownię.', 'error');
    }
  };

  const removeItem = (id: string) => {
    dispatch({type: 'REMOVE_ITEM', payload: id});
    push('Produkt usunięty z koszyka.', 'info');
    calculateSum();
  };

  const savedCart = localStorage.getItem('cart');
  if (savedCart === '[]' || savedCart == 'undefined') {
    fetch('http://localhost:3001/api/cart')
      .then(res => {
        if (!res.ok) throw new Error('Cart is empty');
        return res.json();
      })
      .then(data => {
        localStorage.setItem('cart', JSON.stringify(data));
        return data;
      });
  }

  useEffect(() => {
    if (myCart) calculateSum();
  }, [myCart]);

  if (myCart?.length === 0 || typeof myCart === 'undefined') {
    return (
      <div className={styles.page}>
        <PageHeader
          crumbs={[{label: 'Strona główna', href: '/'}, {label: 'Koszyk'}]}
        />
        <EmptyState
          icon={<CartIcon size={24} />}
          title="Twój koszyk jest pusty"
          description="Dodaj produkty z kategorii lub wróć do promocji. Koszyk zapamięta je do następnej wizyty."
          action={<ButtonLink href="/">Przejdź do sklepu</ButtonLink>}
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <PageHeader
        crumbs={[{label: 'Strona główna', href: '/'}, {label: 'Koszyk'}]}
      />

      <div className={styles.layout}>
        <section className={styles.list} aria-labelledby="cart-list-title">
          <h2 className="visually-hidden" id="cart-list-title">
            Produkty w koszyku
          </h2>

          {myCart?.map((el: CartTypes, index: number) => {
            return (
              <CartItem
                key={index}
                index={index}
                name={el.name}
                productId={el.id}
                price={el.price}
                quantity={el.quantity}
                icon={el.icon}
                calculateProductPrice={calculateProductPrice}
                onRemove={removeItem}
              />
            );
          })}

          <div className={styles.listFooter}>
            <a className={styles.backLink} href="/">
              ← Kontynuuj zakupy
            </a>
            <p className={styles.taxNote}>
              Faktura VAT dostępna po zalogowaniu.
            </p>
          </div>
        </section>

        <aside className={styles.summary} aria-labelledby="summary-title">
          <h2 className={styles.summaryTitle} id="summary-title">
            Podsumowanie
          </h2>

          <dl className={styles.summaryList}>
            <div>
              <dt>Dostawa</dt>
              <dd>{shipping === 0 ? 0 : shipping} zł</dd>
            </div>
            {applied && (
              <div className={styles.discount}>
                <dt>Kod COMPX15</dt>
                <dd>-{summary * discountPercent} zł</dd>
              </div>
            )}
            <div className={styles.summaryTotal}>
              <dt>Do zapłaty</dt>
              <dd>{applied ? discount : summary} zł</dd>
            </div>
          </dl>

          {freeShipping > summary && (
            <p className={styles.shippingHint}>
              Dodaj produkty za <strong>{freeShipping - summary}</strong> zł,
              aby otrzymać darmową dostawę.
            </p>
          )}

          <form className={styles.promo} onSubmit={applyCode}>
            <label className={styles.promoLabel} htmlFor="promo-code">
              Kod rabatowy
            </label>
            <div className={styles.promoRow}>
              <input
                id="promo-code"
                className={styles.promoInput}
                name="code"
                placeholder="np. COMPX15"
                value={code}
                onChange={e => setCode(e.target.value)}
                autoComplete="off"
              />
              <Button type="submit" variant="secondary" size="sm">
                Zastosuj
              </Button>
            </div>
          </form>

          <Button
            block
            onClick={() =>
              push('Przejście do płatności (nie zaimplementowano).', 'info')
            }
          >
            Przejdź do kasy
          </Button>
          <button
            disabled={summary ? false : true}
            onClick={saveCartLocalStorage}
          >
            Zapłać
          </button>

          <ul className={styles.methods} aria-label="Dostępne metody płatności">
            <li>BLIK</li>
            <li>Przelew</li>
            <li>Karta</li>
            <li>Ratunki 0%</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
