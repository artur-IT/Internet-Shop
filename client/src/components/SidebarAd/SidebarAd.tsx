import styles from './SidebarAd.module.css';

export function SidebarAd() {
  return (
    <div className={styles.wrap}>
      <p className={styles.label}>Reklama</p>

      <div className={styles.card}>
        <span className={styles.tag}>Nowość</span>
        <h2 className={styles.title}>Monitory 240 Hz</h2>
        <p className={styles.text}>
          Wybierz monitor do gier i pracy. Sprawdzone modele w promocyjnych cenach.
        </p>
        <a className={styles.link} href="#/kategoria/monitory">
          Zobacz monitory
        </a>
      </div>

      <div className={styles.strip}>
        <p className={styles.stripTitle}>-15% na akcesoria</p>
        <p className={styles.stripText}>Kod: COMPX15 · do 14.12</p>
      </div>
    </div>
  );
}
