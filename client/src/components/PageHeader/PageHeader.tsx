import styles from './PageHeader.module.css';

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  crumbs?: Crumb[];
};

export function PageHeader({ crumbs }: PageHeaderProps) {
  return (
    <div className={styles.header}>
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Ścieżka nawigacji">
          <ol className={styles.crumbs}>
            {crumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className={styles.crumb}>
                {crumb.href ? (
                  <a href={`${crumb.href}`}>{crumb.label}</a>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
