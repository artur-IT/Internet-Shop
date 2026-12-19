import type {ReactNode} from 'react';
import styles from './PageHeader.module.css';

type Crumb = {label: string; href?: string};

type PageHeaderProps = {
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  actions?: ReactNode;
};

export function PageHeader({title, lead, crumbs, actions}: PageHeaderProps) {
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

      <div className={styles.row}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </div>
  );
}
