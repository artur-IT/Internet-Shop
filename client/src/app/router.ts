import { useEffect, useState } from 'react';

const readHash = () => {
  const raw = window.location.hash.replace(/^#/, '');
  return raw.startsWith('/') ? raw : '/';
};

/** Minimal hash router — no dependencies, works on any static host. */
export function useRoute() {
  const [path, setPath] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setPath(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [path]);

  return path;
}

export const navigate = (to: string) => {
  window.location.hash = to;
};

export const isActive = (current: string, target: string) =>
  target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
