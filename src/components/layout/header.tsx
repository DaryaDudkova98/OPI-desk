import { Link } from 'react-router-dom';
import styles from './header.module.scss';
import logo from '../../assets/unet-logo.svg';

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoWrapper}>
        <img src={logo} alt="UNET" className={styles.logoImage} />
        <p>OPI DESK</p>
      </Link>
    </header>
  );
};