import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.column}>
          <p className={styles.brand}>
            Comp<span className={styles.brandAccent}>X</span>
          </p>
          <p className={styles.claim}>
            Najczęściej wybierany sprzęt komputerowy w internecie.
          </p>
          <address className={styles.address}>
            CompX Sp. z o.o.
            <br />
            ul. Komputerowa 12
            <br />
            43-186 Orzesze
          </address>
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
            <li className={styles.muted}>pon.–pt. 8:00–18:00</li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.heading}>Informacje</h2>
          <ul className={styles.list}>
            <li>
              <a className={styles.link} href="#/o-nas">
                O sklepie
              </a>
            </li>
            <li>
              <a className={styles.link} href="#/regulamin">
                Regulamin
              </a>
            </li>
            <li>
              <a className={styles.link} href="#/reklamacje">
                Reklamacje i zwroty
              </a>
            </li>
            <li>
              <a className={styles.link} href="#/prywatnosc">
                Polityka prywatności
              </a>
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
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>© {new Date().getFullYear()} CompX. Projekt demonstracyjny.</p>
          <p className={styles.muted}>NIP 000 000 00 00 · KRS 0000000000</p>
        </div>
      </div>
    </footer>
  );
}
