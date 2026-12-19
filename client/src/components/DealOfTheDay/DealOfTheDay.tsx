import {useEffect, useState} from 'react';
import {ChevronRight, ProductGlyph} from '../Icons';
import styles from './DealOfTheDay.module.css';

type HitProduct = {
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

export default function DealOfTheDay() {
  const [hit, setHit] = useState<HitProduct>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/hit`)
      .then(response => {
        if (!response.ok) throw new Error('Error retrieving sale products');
        return response.json();
      })
      .then(data => {
        const randomProducts = data.sort(() => 0.5 - Math.random());
        setHit(randomProducts.slice(0, 1)[0]);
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
      <section className={styles.hit}>
        {!hit ? (
          <p style={{textAlign: 'center', fontStyle: 'italic'}}>
            Dzisiaj hitów nie ma!
          </p>
        ) : (
          <article className={styles.saleItem} key={hit.id}>
            <div className={styles.copy}>
              <span className={styles.eyebrow}>HIT dnia!</span>
              <h4>{hit.name}</h4>
              <p className={styles.desc}>{hit.description}</p>

              <div className={styles.priceRow}>
                <span className={styles.price}>{hit.price} zł</span>
                <div className={styles.priceRowDiscount}>
                  {hit.oldPrice && (
                    <s className={styles.oldPrice}>{hit.oldPrice} zł</s>
                  )}
                  {hit.oldPrice && (
                    <span className={styles.saving}>
                      -{Math.round((1 - hit.price / hit.oldPrice) * 100)}%
                    </span>
                  )}
                </div>
              </div>

              <a
                className={styles.cta}
                href={`/category/${hit.category}/${hit.subcategory}/${hit.id}`}
              >
                Zobacz ofertę
                <ChevronRight size={16} />
              </a>
            </div>

            <div className={styles.visual} aria-hidden="true">
              <ProductGlyph icon={hit.icon} size={104} />
            </div>
          </article>
        )}
      </section>
    </section>
  );
}
