import {Link} from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.column}>
          <p className={styles.brand}>
            Comp<span className={styles.brandAccent}>X</span>
          </p>
          <address className={styles.address}>
            Sp. z o.o.
            <br />
            ul. Komputerowa 12
            <br />
            43-186 Orzesze
          </address>
          <p className={styles.address}>NIP 541 777 22 88</p>
          <p className={styles.address}> KRS 0123456789</p>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Kontakt</h2>
          <ul className={styles.list}>
            <li>
              <a className={styles.link} href="tel:+48321234567">
                tel. 32 123 45 67
              </a>
            </li>
            <li>
              <a className={styles.link} href="mailto:kontakt@compx.pl">
                kontakt@compx.pl
              </a>
            </li>
            <li className={styles.muted}>pon.–pt. 9:00–17:00</li>
            <li>
              <Link className={styles.link} to="/contact">
                Formularz kontaktowy
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Informacje</h2>
          <ul className={styles.list}>
            <li>
              <Link className={styles.link} to="/about">
                O sklepie
              </Link>
            </li>
            <li>
              <Link className={styles.link} to="/documents/regulamin">
                Regulamin
              </Link>
            </li>
            <li>
              <Link className={styles.link} to="/documents/reklamacje">
                Reklamacje i zwroty
              </Link>
            </li>
            <li>
              <Link className={styles.link} to="/documents/prywatnosc">
                Polityka prywatności
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Zakupy</h2>
          <ul className={styles.list}>
            <li className={styles.muted}>Darmowa dostawa od 299 zł</li>
            <li className={styles.muted}>Zwrot do 30 dni</li>
            <li className={styles.muted}>Gwarancja 24 miesiące</li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Social media</h2>
          <ul className={styles.list}>
            <li className={styles.muted}>
              <p>
                <a href="#">Facebook</a>
              </p>
              <p>
                <a href="#">Instagram</a>
              </p>
              <p>
                <a href="#">Twitter</a>
              </p>
              <p>
                <a href="#">Youtube</a>
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottomInner}`}>
        <p>
          © {new Date().getFullYear()} CompX. Projekt demonstracyjny{' '}
          <a href="https://github.com/artur-IT">Artur-IT</a>
        </p>
      </div>
    </footer>
  );
}
