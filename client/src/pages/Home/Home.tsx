import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import {Outlet, useLocation} from 'react-router-dom';
import style from '../Home/Home.module.css';

export default function Home() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const Welcome = () => {
    return (
      <div className={style.welcome}>
        <p className={style.title}>Twój ulubiony sklep komputerowy</p>
        <p> Sprawdź dzisiejsze promocje dnia i wyprzedaże!</p>
      </div>
    );
  };

  return (
    <>
      <Header />
      <main className={style.main}>
        {isHome ? <Welcome /> : ''}
        <Outlet /> {/* render routing child from main.tsx */}
      </main>
      <Footer />
    </>
  );
}
