import { Breadcrumbs } from '../components/ui/breadcrumbs';
import styles from './report.module.scss';

export const Report = () => {
  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'данные для статистики' }]} />

      <div className={styles.header}>
        <h1>Данные для статистики</h1>
      </div>

      <div className={styles.filterCard}>
        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <label>Дата платежа с</label>
            <input type="text" placeholder="дд.мм.гггг" />
          </div>
          <div className={styles.filterGroup}>
            <label>Дата платежа по</label>
            <input type="text" placeholder="дд.мм.гггг" />
          </div>
          <div className={styles.filterGroup}>
            <label>Провайдер</label>
            <select>
              <option>Все</option>
            </select>
          </div>
          <div className={styles.filterGroup}>
            <label>Наименование организации</label>
            <select>
              <option>Все организации</option>
            </select>
          </div>
        </div>
        
        <div className={styles.filterActions}>
          <button className={styles.applyBtn}>Применить</button>
          <button className={styles.resetBtn}>Сбросить</button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Сумма возмещения оборудования</span>
          <span className={styles.statValue}>600,00 BYN</span>
          <span className={styles.statSubtext}>По всем вида лицам за период</span>
        </div>
        
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Санкции за нарушение договора</span>
          <span className={styles.statValue}>3 677,78 BYN</span>
          <span className={styles.statSubtext}>Пени + штраф за несвоевременный возврат оборудования</span>
        </div>
        
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Сумма основного долга</span>
          <span className={styles.statValue}>3 603,60 BYN</span>
          <span className={styles.statSubtext}>По всем вида лицам за период</span>
        </div>
        
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Сумма госпошлины</span>
          <span className={styles.statValue}>657,63 BYN</span>
          <span className={styles.statSubtext}>госпошлина</span>
        </div>
      </div>
    </div>
  );
};