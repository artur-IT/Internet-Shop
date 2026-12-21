import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import NotFound from '../../components/NotFound';
import styles from './Advices.module.css';

type PostTypes = {id: string; title: string; text: string};

export default function Advices() {
  const {slug} = useParams();
  const [error, setError] = useState(false);
  const [post, setPost] = useState<PostTypes | null>(null);
  const [otherPosts, setOtherPosts] = useState<
    Array<{id: string; title: string}>
  >([]);

  //   useEffect(() => {
  //     fetch(`http://localhost:3001/api/advices/${slug}`)
  //       .then(res => {
  //         if (!res.ok) throw new Error('Post not found');
  //         return res.json();
  //       })
  //       .then(data => setPost(data))
  //       .catch(err => {
  //         setError(true);
  //         console.log(err);
  //       });
  //   }, [slug]);

  useEffect(() => {
    fetch(`http://localhost:3001/api/advices`)
      .then(res => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then(data => {
        setOtherPosts(data);
        if (slug && data.length > 0) {
          const foundPost = data.find((post: PostTypes) => post.id === slug);
          setPost(foundPost || null);
        } else {
          setPost(null);
        }
      })
      .catch(err => {
        setError(true);
        console.log(err);
      });
  }, [slug]);

  if (error) return <NotFound info="Nie ma takiego artykułu." />;
  if (!post) return <p>Wczytywanie...</p>;

  return (
    <>
      <section className={styles.container}>
        <h2>Doradzamy</h2>
        <article className={styles.content} key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.text}</p>
        </article>
      </section>

      <section className={styles.section} aria-labelledby="values-title">
        <h4 className={styles.title} id="values-title">
          Sprawdź pozostałe nasze porady
        </h4>
        <ul className={styles.values}>
          {otherPosts
            .filter(el => el.id !== slug)
            .map(value => (
              <li className={styles.value} key={value.id}>
                <p className={styles.valueText}>
                  <Link className={styles.postLink} to={`/advices/${value.id}`}>
                    {value.title}
                  </Link>
                </p>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
