import styles from '../Advices/Advices.module.css';

const advices = [
  {
    title: 'Co pod choinkę?🎄',
    text: 'Święta Bożego Narodzenie już za pasem, a witryny internetowe są przeładowane promocjami, okazjami, zdjęciami. Co robić? co wybrać? za ile?',
  },
  {
    title: 'Jaką matrycę wybrać? 🖥️',
    text: 'LED, OLED, QOLED itd. nazwy dość podobne, ale to jednak nie to samo. Co najczęściej robimy? gramy, piszemy, przeglądamy internet? ',
  },
  {
    title: 'Czy biurko jest ważne? 🤔',
    text: 'Niby kilka desek z nogami w kolorze drewna lub białem. Do tego kilka szuflad. Czy to nie wystarczy? A może coś więcej? Porty USB, regulowana wysokość?',
  },
];

export default function Advices() {
  return (
    <section className={styles.section} aria-labelledby="values-title">
      <h2 className={styles.title} id="values-title">
        Doradzamy
      </h2>
      <ul className={styles.values}>
        {advices.map(value => (
          <li className={styles.value} key={value.title}>
            <h3 className={styles.valueTitle}>{value.title}</h3>
            <p className={styles.valueText}>{value.text}</p>
            <a className={styles.postLink} href="#">
              czytaj dalej...
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
