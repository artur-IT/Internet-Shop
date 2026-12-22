import {CartIcon, MoonIcon, OrdersIcon, SunIcon, UserIcon} from '../Icons';
import {isActive, useRoute} from '../../app/router';
import styles from './TopNav.module.css';
import {useTheme} from '../../app/useTheme';
import {Link} from 'react-router-dom';
import {useCart} from '../../context/CartContext';

export function TopNav() {
  const path = useRoute();
  const {cartCounter} = useCart();
  const {theme, toggle} = useTheme();

  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>Darmowa dostawa od 500 zł · zwrot 30 dni</p>

        <nav className={styles.links} aria-label="Konto i koszyk">
          <Link
            to={'/cart'}
            className={`${styles.link} ${isActive(path, '/cart') ? styles.active : ''}`}
            aria-current={isActive(path, '/cart') ? 'page' : undefined}
            aria-label={
              cartCounter ? `Koszyk ${cartCounter} produkty` : undefined
            }
          >
            <span className={styles.icon}>
              {' '}
              <CartIcon size={18} />{' '}
            </span>
            <span className={styles.label}>Koszyk</span>
            <span className={styles.badge} aria-hidden="true">
              {cartCounter}
            </span>
          </Link>
          <Link
            to={'/login'}
            className={`${styles.link} ${isActive(path, '/login') ? styles.active : ''}`}
            aria-current={isActive(path, '/login') ? 'page' : undefined}
          >
            <span className={styles.icon}>
              {' '}
              <UserIcon size={18} />{' '}
            </span>
            <span className={styles.label}>Zaloguj</span>
          </Link>
          <Link
            to={'/order-history'}
            className={`${styles.link} ${isActive(path, '/order-history') ? styles.active : ''}`}
            aria-current={isActive(path, '/order-history') ? 'page' : undefined}
          >
            <span className={styles.icon}>
              {' '}
              <OrdersIcon size={18} />{' '}
            </span>
            <span className={styles.label}> Historia zamówień </span>
          </Link>

          <span className={styles.divider} aria-hidden="true" />

          <button
            type="button"
            className={styles.iconButton}
            onClick={toggle}
            aria-pressed={theme === 'dark'}
            aria-label={
              theme === 'dark' ? 'Włącz tryb jasny' : 'Włącz tryb ciemny'
            }
            title={theme === 'dark' ? 'Tryb jasny' : 'Tryb ciemny'}
          >
            {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
        </nav>
      </div>
    </div>
  );
}
