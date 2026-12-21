// import {ButtonLink} from '../components/Button/Button';
import {ButtonLink} from '../../components/Button/Button';
import {PageHeader} from '../../components/PageHeader/PageHeader';
import styles from './About.module.css';

const values = [
  {
    title: 'Doradzamy, nie sprzedajemy',
    text: 'Pytamy o zastosowanie, budżet i system. Jeśli taniej będzie kupić mniej — tak powiemy.',
  },
  {
    title: 'Konkretna specyfikacja',
    text: 'Każdy produkt ma pełną tabelę parametrów i informację, czego w nim nie ma.',
  },
  {
    title: 'Serwis po zakupie',
    text: 'Przyjmujemy sprzęt do naprawy w salonie w Jastrzębiu-Zdroju, bez wysyłki kurierem.',
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <PageHeader
        title="O CompX"
        lead="Sklep komputerowy prowadzony od 2014 roku. Cztery osoby, jeden salon i prosta zasada: sprzedajemy sprzęt, który sami chcielibyśmy kupić."
        crumbs={[{label: 'Strona główna', href: '/'}, {label: 'O nas'}]}
      />

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.section} aria-labelledby="story-title">
            <h2 className={styles.title} id="story-title">
              Jak to się zaczęło
            </h2>
            <p className={styles.text}>
              Zaczynaliśmy od serwisu komputerów w niewielkim lokalu przy ulicy
              Przykładowej. Po kilku latach klienci zaczęli pytać, co kupić — i
              tak powstał sklep. Do dziś ponad połowa zamówień pochodzi od osób,
              które wracają albo polecają nas znajomym.
            </p>
            <p className={styles.text}>
              Nie mamy magazynu wielkości hali. Trzymamy to, co realnie schodzi,
              a resztę zamawiamy u dystrybutorów. Dzięki temu nie musimy
              windować cen, żeby utrzymać półki pełne produktów, których nikt
              nie kupuje.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="values-title">
            <h2 className={styles.title} id="values-title">
              Na czym nam zależy
            </h2>
            <ul className={styles.values}>
              {values.map(value => (
                <li className={styles.value} key={value.title}>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueText}>{value.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="contact-title">
            <h2 className={styles.title} id="contact-title">
              Kontakt
            </h2>
            <div className={styles.contactCard}>
              <address className={styles.address}>
                <strong>CompX Sp. z o.o.</strong>
                <br />
                ul. Przykładowa 12
                <br />
                44-335 Jastrzębie-Zdrój
                <br />
                NIP 000 000 00 00
              </address>
              <div className={styles.contactList}>
                <p>
                  Telefon: <a href="tel:+48321234567">32 123 45 67</a>
                </p>
                <p>
                  E-mail: <a href="mailto:kontakt@compx.pl">kontakt@compx.pl</a>
                </p>
                <p>
                  Reklamacje:{' '}
                  <a href="mailto:reklamacje@compx.pl">reklamacje@compx.pl</a>
                </p>
              </div>
              <div className={styles.hours}>
                <p className={styles.hoursTitle}>Godziny otwarcia</p>
                <dl className={styles.hoursList}>
                  <div>
                    <dt>pon.–pt.</dt>
                    <dd>9:00–17:00</dd>
                  </div>
                  <div>
                    <dt>sobota</dt>
                    <dd>9:00–14:00</dd>
                  </div>
                  <div>
                    <dt>niedziela</dt>
                    <dd>nieczynne</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className={styles.cta}>
              <div>
                <h3 className={styles.ctaTitle}>
                  Potrzebujesz pomocy przy wyborze?
                </h3>
                <p className={styles.ctaText}>
                  Odpowiadamy zwykle w ciągu kilku godzin w dni robocze.
                </p>
              </div>
              <ButtonLink href="mailto:kontakt@compx.pl" variant="secondary">
                Napisz do nas
              </ButtonLink>
            </div>
          </section>
        </div>

        <aside className={styles.side} aria-label="CompX w liczbach">
          <div className={styles.statCard}>
            <p className={styles.statValue}>12 lat</p>
            <p className={styles.statLabel}>na rynku</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statValue}>38 000</p>
            <p className={styles.statLabel}>zrealizowanych zamówień</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statValue}>4,8 / 5</p>
            <p className={styles.statLabel}>średnia z 2 100 opinii</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
