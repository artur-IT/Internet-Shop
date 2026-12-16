import {CartIcon, MoonIcon, OrdersIcon, SunIcon, UserIcon} from '../Icons';
import {isActive, useRoute} from '../../app/router';
import styles from './TopNav.module.css';
import {useTheme} from '../../app/useTheme';
import {Link} from 'react-router-dom';
import {useCart} from '../../context/CartContext';

export function TopNav() {
  const path = useRoute();
  const {cartCounter} = useCart();

  const links = [
    {
      to: '/cart',
      label: 'Koszyk',
      icon: <CartIcon size={18} />,
      count: cartCounter,
    },
    {to: '/login', label: 'Zaloguj', icon: <UserIcon size={18} />},
    {
      to: '/order-history',
      label: 'Historia zamówień',
      icon: <OrdersIcon size={18} />,
    },
  ];
  const {theme, toggle} = useTheme();

  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>Darmowa dostawa od 500 zł · zwrot 30 dni</p>

        <nav className={styles.links} aria-label="Konto i koszyk">
          {links.map(({to, label, icon, count}) => (
            <Link
              key={to}
              to={to}
              className={`${styles.link} ${isActive(path, to) ? styles.active : ''}`}
              aria-current={isActive(path, to) ? 'page' : undefined}
              aria-label={count ? `${label}, ${count} produkty` : undefined}
            >
              <span className={styles.icon}>{icon}</span>
              <span className={styles.label}>{label}</span>
              {count ? (
                <span className={styles.badge} aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </Link>
          ))}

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
