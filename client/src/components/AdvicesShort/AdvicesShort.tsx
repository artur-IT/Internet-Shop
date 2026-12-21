import styles from '../AdvicesShort/AdvicesShort.module.css';
import {Link} from 'react-router-dom';
import {useEffect, useState} from 'react';
import NotFound from '../NotFound';

export default function AdvicesShort() {
  const [posts, setPosts] = useState<
    Array<{id: string; title: string; truncatedText: string}>
  >([]);
  const [error, setError] = useState(false);
  const trimmedWelcomePosts = (
    articles: Array<{id: string; title: string; text: string}>,
  ) => {
    const finalWelcomePosts = articles.map(post => {
      return {
        id: post.id,
        title: post.title,
        truncatedText: truncateText(post.text, 3),
      };
    });
    setPosts(finalWelcomePosts);
  };

  function truncateText(text: string, maxSentences = 3) {
    const sentences = text.split(
      /(?<!\w\.\w.)(?<![A-Z][a-z]\.)(?<=\.|\!|\?)\s/,
    );

    if (sentences.length <= maxSentences) return text;

    const truncated = sentences.slice(0, maxSentences).join(' ');
    return truncated;
  }

  useEffect(() => {
    fetch(`http://localhost:3001/api/advices`)
      .then(res => {
        if (!res.ok) throw new Error('Advices not found');
        return res.json();
      })
      .then(data => {
        trimmedWelcomePosts(data.slice(0, 3));
      })
      .catch(err => {
        setError(true);
        console.log(err);
      });
  }, []);

  if (error) return <NotFound info="Nie ma takiego artykułu." />;

  return (
    <section className={styles.section} aria-labelledby="values-title">
      <h2 className={styles.title} id="values-title">
        Doradzamy
      </h2>
      <ul className={styles.values}>
        {posts.map(value => (
          <li className={styles.value} key={value.id}>
            <h3 className={styles.valueTitle}>{value.title}</h3>
            <p className={styles.valueText}>
              {value.truncatedText}
              <Link className={styles.postLink} to={`/advices/${value.id}`}>
                ...czytaj dalej
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
