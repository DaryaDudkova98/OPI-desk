import { Link } from 'react-router-dom';
import styles from './breadcrumbs.module.scss';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
  <nav className={styles.breadcrumbs}>
    <Link to="/" className={styles.homeIcon}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    </Link>

    <span className={styles.separator}>&gt;</span>

    {items.map((item, index) => (
      <div key={index} className={styles.itemWrapper}>
        {index > 0 && <span className={styles.separator}>&gt;</span>}
        
        {item.path ? (
          <Link to={item.path} className={styles.link}>
            {item.label}
          </Link>
        ) : (
          <span className={styles.current}>{item.label}</span>
        )}
      </div>
    ))}
  </nav>
);
};