import {useState} from 'react';
import styles from '../Login/Login.module.css';
import {Button, ButtonLink} from '../../components/Button/Button';
import {useToast} from '../../components/Toast/ToastProvider';
import {useAuth} from '../../context/AuthContext';

export default function Login() {
  const {login, logout, isLogged} = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isResetPass, setIsResetPass] = useState(false);

  const {push} = useToast();

  const forgotPass = () => {
    push(
      'Podaj adres email. Jeśli jest w naszej bazazie to wyślemy na niego link do resetu hasła.',
      'info',
    );
    setIsResetPass(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const userEmail = e.target.email.value;
    const userPass = e.target.password.value;
    login({email: userEmail, password: userPass});
    if (!isLogged) return push('Zły email lub hasło', 'error');
    if (isLogged) return push('Użytkownik zalogowany', 'success');

    //   try {
    //     const response = await fetch('http://localhost:3001/api/auth/login', {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json',
    //       },
    //       body: JSON.stringify({
    //         email: login,
    //         password: password,
    //       }),
    //     });

    //     const data = await response.json();

    //     if (response.ok) {
    //       localStorage.setItem('token', data.token);
    //     } else {
    //       setError(data.message || 'Nieprawidłowy email lub hasło');
    //     }
    //   } catch (err) {
    //     setError('Błąd połączenia z serwerem');
    //     console.error(err);
    //   }
  };

  return (
    <section className={styles.container}>
      <form onSubmit={handleSubmit}>
        <h2>Logowanie</h2>
        {error && <p style={{color: 'red'}}>{error}</p>}
        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <label>Hasło</label>
        <input
          name="password"
          type="password"
          placeholder="hasło"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <div className={styles.buttons}>
          <ButtonLink href={'/'} variant="secondary">
            Anuluj
          </ButtonLink>
          <Button type="submit">Zaloguj</Button>
        </div>
        <div className={styles.links}>
          <button onClick={forgotPass}>Przypomnij hasło</button>
          {isResetPass ? (
            <div className={styles.resetContainer}>
              <label>Podaj email do resetu hasła</label>
              <input
                type="email"
                placeholder="email"
                // value={login}
                // onChange={e => setLogin(e.target.value)}
                required
              />
              <button
                className={styles.buttonReset}
                onClick={() => {
                  push(
                    'DEMO - Nie wysłaliśmy instrukcji resetu hasła na podany email.',
                    'success',
                  );
                  setIsResetPass(false);
                }}
              >
                Resetuj hasło
              </button>
            </div>
          ) : (
            ''
          )}
          <a
            href="#"
            onClick={() => {
              push(
                'To jest wersja DEMO sklepu. Brak możliwości zakładania kont.',
                'error',
              );
            }}
          >
            Załóż konto
          </a>
        </div>
      </form>
    </section>
  );
}
