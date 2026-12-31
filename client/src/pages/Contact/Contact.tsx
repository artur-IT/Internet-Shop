import type {FormEvent} from 'react';
import {Button} from '../../components/Button/Button';
import {useToast} from '../../components/Toast/ToastProvider';
import styles from './Contact.module.css';

const contactTopics = [
  'Pomoc w wyborze produktu',
  'Status zamówienia',
  'Reklamacja lub zwrot',
  'Pytanie dotyczące dostawy',
  'Inny temat',
];

export default function Contact() {
  const {push} = useToast();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    push(
      'Dziękujemy za wiadomość. Skontaktujemy się z Tobą wkrótce.',
      'success',
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.card} aria-labelledby="contact-form-title">
        <h2 className={styles.title} id="contact-form-title">
          Napisz do nas
        </h2>
        <p className={styles.description}>
          Wypełnij formularz, a skontaktujemy się z Tobą na podany adres e-mail.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="contact-name">Imię</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={50}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">Adres e-mail</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={50}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-topic">Temat kontaktu</label>
            <select id="contact-topic" name="topic" defaultValue="" required>
              <option value="" disabled>
                Wybierz temat
              </option>
              {contactTopics.map(topic => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message">Wiadomość</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={450}
              required
            />
          </div>
          <div
            style={{
              display: 'flex',
              margin: '0 auto',
              justifyContent: 'center',
            }}
          >
            <Button type="submit">Wyślij wiadomość</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
