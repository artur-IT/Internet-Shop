import {useState} from 'react';
import styles from '../Login/Login.module.css';
import {Button} from '../../components/Button/Button';
import {useToast} from '../../components/Toast/ToastProvider';
import {useAuth} from '../../context/AuthContext';
import {useNavigate} from 'react-router-dom';

type Props = {
  setShowLogin: (value: boolean) => void;
};

export default function Login({setShowLogin}: Props) {
  const {login, error} = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [isResetPass, setIsResetPass] = useState(false);
  const {push} = useToast();
  const navigate = useNavigate();

  const forgotPass = () => {
    push(
      'Podaj adres email. Jeśli jest w naszej bazie to wyślemy na niego link do resetu hasła.',
      'info',
    );
    setIsResetPass(true);
  };

  const handleReset = () => {
    if (!resetEmail) {
      push('Podaj adres email', 'error');
      return;
    }
    setResetEmail(resetEmail);
    setIsResetPass(false);
    push(
      'DEMO - Nie wysłaliśmy instrukcji resetu hasła na podany email.',
      'success',
    );
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const userEmail = e.target.email.value;
    const userPass = e.target.password.value;

    const checkLogin = login({email: userEmail, password: userPass});
    if (checkLogin === false) {
      push(error, 'error');
    } else {
      push('Użytkownik zalogowany', 'success');
      setShowLogin(false);
      navigate('/');
    }
  };

  return (
    <section className={styles.container}>
      <form onSubmit={handleSubmit}>
        <h2>Logowanie</h2>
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
          <Button onClick={() => setShowLogin(false)} variant="secondary">
            Anuluj
          </Button>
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
                onChange={e => setResetEmail(e.target.value)}
                required
              />
              <button className={styles.buttonReset} onClick={handleReset}>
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
