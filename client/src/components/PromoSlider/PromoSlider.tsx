import {useEffect, useState} from 'react';
import type {HTMLAttributes} from 'react';
import {ChevronRight, ProductGlyph} from '../Icons';
import styles from './PromoSlider.module.css';

type PromoSliderProps = {
  items: PromoProduct[];
  interval?: number;
};

type PromoProduct = {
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

/** Keeps inactive slides out of the tab order and the a11y tree. */
const hiddenProps = (isActive: boolean) =>
  isActive
    ? {}
    : ({
        inert: false,
        'aria-hidden': true,
      } as unknown as HTMLAttributes<HTMLElement>);

export function PromoSlider({items, interval = 6000}: PromoSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reduced) return;
    const id = window.setInterval(
      () => setIndex(i => (i + 1) % items.length),
      interval,
    );
    return () => window.clearInterval(id);
  }, [paused, interval, items.length]);

  return (
    <section
      className={styles.slider}
      aria-roledescription="karuzela"
      aria-label="Promocje tygodnia"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {!items || items.length === 0 ? (
        <p style={{textAlign: 'center', fontStyle: 'italic'}}>
          Dzisiaj brak promocji, ale jutro na pewno się tutaj coś pojawi!
        </p>
      ) : (
        <>
          <div className={styles.track}>
            {items.map((product, i) => {
              const isActive = i === index;
              return (
                <article
                  key={product.id}
                  className={`${styles.slide} ${isActive ? styles.slideActive : ''}`}
                  role="group"
                  aria-roledescription="slajd"
                  aria-label={`${i + 1} z ${items.length}`}
                  aria-hidden={!isActive}
                  {...hiddenProps(isActive)}
                >
                  <div className={styles.copy}>
                    <span className={styles.eyebrow}>Promocja tygodnia</span>
                    <h2 className={styles.title}>{product.name}</h2>
                    <p className={styles.desc}>{product.description}</p>

                    <p className={styles.priceRow}>
                      <span className={styles.price}>{product.price} zł</span>
                      {product.oldPrice && (
                        <s className={styles.oldPrice}>{product.oldPrice} zł</s>
                      )}
                      {product.oldPrice && (
                        <span className={styles.saving}>
                          -
                          {Math.round(
                            (1 - product.price / product.oldPrice) * 100,
                          )}
                          %
                        </span>
                      )}
                    </p>

                    <a
                      className={styles.cta}
                      href={`/category/${product.category.slug}/${product.subcategory.slug}/${product.id}`}
                    >
                      Zobacz ofertę
                      <ChevronRight size={16} />
                    </a>
                  </div>

                  <div className={styles.visual} aria-hidden="true">
                    <ProductGlyph icon={product.icon} size={104} />
                    <span className={styles.visualBrand}>{product.brand}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.controls}>
            <div
              className={styles.dots}
              role="group"
              aria-label="Wybierz promocję"
            >
              {items.map((product, i) => (
                <button
                  key={product.id}
                  type="button"
                  className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={product.name}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>

          <p className="visually-hidden" aria-live="polite">
            {`Slajd ${index + 1} z ${items.length}: ${items[index].name}`}
          </p>
        </>
      )}
    </section>
  );
}
