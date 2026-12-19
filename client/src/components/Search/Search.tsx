import {useState} from 'react';
import {Link} from 'react-router-dom';
import styles from './Search.module.css';

type ProductDetails = {
  id: string;
  name: string;
  categorySlug: string;
  subCategorySlug: string;
};

export default function Search() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState<ProductDetails[]>([]);

  const handleInput = (phrase: string) => {
    setWord(phrase);
    fetch(`http://localhost:3001/api/search?q=${encodeURIComponent(phrase)}`)
      .then(res => {
        if (!res.ok) throw new Error('Products not found');
        return res.json();
      })
      .then((res: ProductDetails[]) => setResult(res));
  };

  return (
    <search>
      <div className={`container ${styles.inner}`}>
        <div
          className={styles.topRow}
          aria-label="Twój ulubiony sklep komputerowy - Sprawdź dzisiejsze promocje dnia i wyprzedaże!"
        >
          <a
            className={styles.logo}
            href="/"
            aria-label="CompX — strona główna"
          >
            <span className={styles.mark} aria-hidden="true">
              C
            </span>
            <span className={styles.logoText}>
              Comp<span className={styles.logoAccent}>X</span>
            </span>
          </a>

          <div className="search">
            <form className={styles.search}>
              <label className="visually-hidden" htmlFor="site-search">
                Szukaj produktów
              </label>
              <input
                id="site-search"
                name="q"
                type="search"
                className={styles.searchInput}
                placeholder="Szukaj: laptop, monitor, mysz…"
                autoComplete="off"
                value={word}
                onChange={e => handleInput(e.target.value)}
              />
            </form>
            <div
              className={styles.filtered_products}
              style={{display: `${word ? 'flex' : 'none'}`}}
            >
              {word
                ? result?.map(el => (
                    <Link
                      to={`/category/${el.categorySlug}/${el.subCategorySlug}/${el.id}`}
                      key={el.id}
                      onClick={() => setWord('')}
                    >
                      {el.name}
                    </Link>
                  ))
                : ''}
            </div>
          </div>

          <div className={styles.utility}>
            <p className={styles.hotline}>
              <span className={styles.hotlineLabel}>Infolinia</span>
              <a href="tel:+48321234567">32 123 45 67</a>
            </p>
          </div>
        </div>
      </div>
    </search>
  );
}
