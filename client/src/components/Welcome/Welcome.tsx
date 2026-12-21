import {useEffect, useState} from 'react';
import styles from './Welcome.module.css';
import {ChevronRight, ProductGlyph} from '../Icons';
import DealOfTheDay from '../DealOfTheDay/DealOfTheDay';
import {ButtonLink} from '../Button/Button';
import Advices from '../AdvicesShort/AdvicesShort';
import AdvicesShort from '../AdvicesShort/AdvicesShort';

type SaleProduct = {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  description: string;
  category: {name: string; slug: string};
  subcategory: {name: string; slug: string};
  icon: string;
};

export default function Welcome() {
  const [sale, setSale] = useState<SaleProduct[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/hit`)
      .then(response => {
        if (!response.ok) throw new Error('Error retrieving sale products');
        return response.json();
      })
      .then(data => {
        const randomProducts = [...data].sort(() => 0.5 - Math.random());
        setSale(randomProducts.slice(0, 3));
        setLoading(false);
      })
      .catch(err => {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Wczytywanie...</p>;
  if (error) return <p>Błąd: {error}</p>;

  return (
    <section className={styles.container}>
      <section className={styles.aside}>
        <DealOfTheDay />
      </section>

      <section className={styles.sale}>
        {!sale || sale.length === 0 ? (
          <p style={{textAlign: 'center', fontStyle: 'italic'}}>
            Dzisiaj brak wyprzedaży, ale jutro na pewno coś się znajdzie!
          </p>
        ) : (
          <>
            <section className={styles.welcome} aria-labelledby="welcome-title">
              <p className={styles.eyebrow_header}>Sklep komputerowy</p>
              <h1 className={styles.title} id="welcome-title">
                Sprzęt, który po prostu działa
              </h1>
              <p className={styles.lead}>
                CompX to niewielki sklep z komputerami, monitorami i
                akcesoriami. Wybieramy konfiguracje, które mają sens — bez
                zbędnych dodatków i bez marketingowego szumu. Doradzimy przy
                wyborze i pomożemy po zakupie.
              </p>

              <div className={styles.actions}>
                <ButtonLink href="/about" variant="secondary">
                  O sklepie
                </ButtonLink>
              </div>

              <dl className={styles.stats}>
                <div className={styles.stat}>
                  <dt>Produkty</dt>
                  <dd>1 240</dd>
                </div>
                <div className={styles.stat}>
                  <dt>Opinie</dt>
                  <dd>4,8 / 5</dd>
                </div>
                <div className={styles.stat}>
                  <dt>Wysyłka</dt>
                  <dd>24 h</dd>
                </div>
              </dl>
            </section>

            {sale.map(product => {
              return (
                <article className={styles.saleItem} key={product.id}>
                  <div className={styles.copy}>
                    {product.oldPrice && (
                      <span className={styles.saving}>
                        -
                        {Math.round(
                          (1 - product.price / product.oldPrice) * 100,
                        )}
                        %
                      </span>
                    )}

                    <div className={styles.visual} aria-hidden="true">
                      <ProductGlyph icon={product.icon} size={104} />
                    </div>

                    <div className={styles.descriptionContainer}>
                      <span className={styles.eyebrow}>Wyprzedaż</span>
                      <h4>{product.name}</h4>

                      <p className={styles.desc}>{product.description}</p>

                      <p className={styles.priceRow}>
                        <span className={styles.price}>{product.price} zł</span>
                        {product.oldPrice && (
                          <s className={styles.oldPrice}>
                            {product.oldPrice} zł
                          </s>
                        )}
                      </p>

                      <ButtonLink
                        href={`/category/${product.category.slug}/${product.subcategory.slug}/${product.id}`}
                      >
                        Zobacz ofertę
                        <ChevronRight size={16} />
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </>
        )}

        <AdvicesShort />
      </section>
    </section>
  );
}
