import style from './Welcome.module.css';

export default function Welcome() {
  return (
    <>
      <section>
        <div className={style.welcome}>
          <p className={style.title}>Twój ulubiony sklep komputerowy</p>
          <p> Sprawdź dzisiejsze promocje dnia i wyprzedaże!</p>
        </div>
      </section>

      <div className={style.container}>
        <section className={style.aside}>Deal of the day!</section>

        <section className={style.sale}>
          <article className={style.saleItem}>
            <p className={style.saleTitle}>Laptop Lenovo IdeaPad 3 15ADA6</p>
            <p className={style.salePrice}>Cena: 1 899,00 zł</p>
          </article>
          <article className={style.saleItem}>
            <p className={style.saleTitle}>Laptop Lenovo IdeaPad 3 15ADA6</p>
            <p className={style.salePrice}>Cena: 1 899,00 zł</p>
          </article>
          <article className={style.saleItem}>
            <p className={style.saleTitle}>Laptop Lenovo IdeaPad 3 15ADA6</p>
            <p className={style.salePrice}>Cena: 1 899,00 zł</p>
          </article>
          <article className={style.saleItem}>
            <p className={style.saleTitle}>Laptop Lenovo IdeaPad 3 15ADA6</p>
            <p className={style.salePrice}>Cena: 1 899,00 zł</p>
          </article>
        </section>
      </div>
    </>
  );
}
