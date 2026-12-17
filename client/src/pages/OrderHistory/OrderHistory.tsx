import {useEffect, useState} from 'react';
import NotFound from '../../components/NotFound';
import styles from './OrderHistory.module.css';

type OrderItem = {
  name: string;
  price: number;
  quantity: number;
};

type Order = {
  id: string;
  items: OrderItem[];
  orderDate: string;
};

export default function OrderHistory() {
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    fetch('http://localhost:3001/api/order-history')
      .then(res => {
        if (!res.ok) throw new Error('Order History not found');
        return res.json();
      })
      .then(data => setOrderHistory(data))
      .catch(err => {
        setError(true);
        console.log(err);
      });
  }, []);

  if (error) return <NotFound info="Brak historii zamówień." />;
  if (!error && orderHistory.length === 0) return <p>Wczytywanie...</p>;

  return (
    <article className={styles.layout}>
      <h4 style={{marginTop: 10, marginLeft: 10}}>Historia Zamówień</h4>
      {orderHistory.map((order: Order) => (
        <div key={order.id} className={styles.item}>
          <ul className={styles.order} aria-label={`Zamówienie ${order.id}`}>
            <div className={styles.itemHeader}>
              <div>Nazwa</div>
              <div style={{textAlign: 'center'}}>Ilość</div>
              <div style={{textAlign: 'center'}}>Cena za 1 szt.</div>
              <div style={{textAlign: 'center'}}>Wartość</div>
            </div>

            {order.items.map((item: OrderItem, index: number) => (
              <li
                className={styles.order}
                aria-label={`Zamówienie ${order.id}`}
                key={index}
              >
                <div>
                  <p>{item.name}</p>
                </div>
                <div style={{margin: '0 auto'}}>
                  <p> {item.quantity} szt.</p>
                </div>
                <div style={{margin: '0 auto'}}>
                  <p> {item.price} zł</p>
                </div>
                <div style={{margin: '0 auto'}}>
                  <p> {item.price * item.quantity} zł</p>
                </div>
              </li>
            ))}

            <div className={styles.orderFooter}>
              <p>Zamówienie: {order.id}</p>
              <p>z dnia: {order.orderDate}</p>
              <p
                style={{
                  marginRight: 16,
                  textAlign: 'right',
                  fontSize: 14,
                  fontStyle: 'normal',
                }}
              >
                Razem:{' '}
                {order.items.reduce(
                  (sum, item) => sum + item.price * item.quantity,
                  0,
                )}{' '}
                zł
              </p>
            </div>
          </ul>
        </div>
      ))}
    </article>
  );
}
