import { BrowserRouter, useRoutes } from 'react-router-dom';
import { Header } from './components/layout/header';
import { Footer } from './components/layout/footer';
import { routes } from './routes';
import styles from './App.module.scss';

function AppRoutes() {
  return useRoutes(routes);
}

function App() {
  return (
    <BrowserRouter>
      <div className={styles.appWrapper}>
        <Header />
        <main className={styles.main}>
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;