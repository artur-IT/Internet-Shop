import Header from '../../components/Header/Header';
import Welcome from '../../components/Welcome/Welcome';
import Footer from '../../components/Footer/Footer';
import {Outlet, useLocation} from 'react-router-dom';
import style from '../Home/Home.module.css';

export default function Home() {
  const location = useLocation();
  const isHome = location.pathname === '/';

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
