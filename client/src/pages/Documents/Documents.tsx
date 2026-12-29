import {useParams} from 'react-router-dom';
import styles from './Documents.module.css';
import {useEffect, useState} from 'react';
import NotFound from '../../components/NotFound';
import ReactMarkdown from 'react-markdown';

type DocsTypes = {title: string; content: string; slug: string};

export default function Documents() {
  const {slug} = useParams<string>();
  const [error, setError] = useState(false);
  const [doc, setDoc] = useState<DocsTypes | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/documents/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Documents not found');
        return res.json();
      })
      .then(data => {
        setDoc(data);
        window.scrollTo({
          top: 100,
          left: 100,
          behavior: 'smooth',
        });
      })
      .catch(err => {
        setError(true);
        console.log(err);
      });
  }, [slug]);

  if (error) return <NotFound info="Nie ma takiego dokumentu" />;

  return (
    <section className={styles.container}>
      <article className={styles.content}>
        <h4>{doc?.title}</h4>
        <ReactMarkdown>{doc?.content}</ReactMarkdown>
      </article>
    </section>
  );
}
