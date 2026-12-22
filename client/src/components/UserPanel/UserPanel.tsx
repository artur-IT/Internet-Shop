import styles from '../UserPanel/UserPanel.module.css';
import {Button} from '../Button/Button';
import {useToast} from '../Toast/ToastProvider';
import {useAuth} from '../../context/AuthContext';
import {useNavigate} from 'react-router-dom';

type Props = {
  setUserPanel: (value: boolean) => void;
};

export default function UserPanel({setUserPanel}: Props) {
  const {logout} = useAuth();
  const {push} = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    push('Pomyślnie wylogowano', 'success');
    setUserPanel(false);
    navigate('/');
  };

  return (
    <section className={styles.container}>
      <h4 style={{textAlign: 'center'}}>Panel Klienta</h4>
      <div className={styles.userData}>
        <a href="#">Ustawienia konta</a>
        <a href="#">Kupione</a>
        <a href="#">Sprzedaję</a>
      </div>

      <div className={styles.buttons}>
        <Button
          onClick={() => setUserPanel(false)}
          variant="secondary"
          size="sm"
        >
          Anuluj
        </Button>
        <Button onClick={handleLogout}>Wyloguj</Button>
      </div>
    </section>
  );
}
