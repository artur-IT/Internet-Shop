import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AlertIcon, CheckIcon, CloseIcon } from '../Icons';
import styles from './Toast.module.css';

type Tone = 'success' | 'error' | 'info';

type ToastItem = { id: number; message: string; tone: Tone };

type ToastApi = { push: (message: string, tone?: Tone) => void };

const ToastContext = createContext<ToastApi>({ push: () => undefined });

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  const remove = useCallback((id: number) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (message: string, tone: Tone = 'success') => {
      const id = ++counter.current;
      setToasts((list) => [...list.slice(-2), { id, message, tone }]);
      window.setTimeout(() => remove(id), 5000);
    },
    [remove],
  );

  const api = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={api}>
      {children}

      <div className={styles.stack} aria-live="polite" aria-atomic="false">
        {toasts.map(({ id, message, tone }) => (
          <div key={id} className={`${styles.toast} ${styles[tone]}`} role="status">
            <span className={styles.icon} aria-hidden="true">
              {tone === 'error' ? <AlertIcon size={18} /> : <CheckIcon size={18} />}
            </span>
            <p className={styles.message}>{message}</p>
            <button
              type="button"
              className={styles.close}
              onClick={() => remove(id)}
              aria-label="Zamknij powiadomienie"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
