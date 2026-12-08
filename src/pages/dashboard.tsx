import styles from './dashboard.module.scss';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const chartData = [
    { month: 'Ноя', value: 350 }, { month: 'Фев', value: 250 },
    { month: 'Мар', value: 280 }, { month: 'Апр', value: 330 },
    { month: 'Май', value: 350 }, { month: 'Июн', value: 250 },
    { month: 'Июл', value: 280 }, { month: 'Авг', value: 330 },
    { month: 'Сен', value: 350 }, { month: 'Окт', value: 250 },
    { month: 'Ноя', value: 280 }, { month: 'Дек', value: 330 },
  ];
  const maxValue = 350;

  return (
    <div className={styles.dashboard}>
      <div className={styles.filterBar}>
  <div className={styles.filterGroup}>
    <label>Дата платежа с</label>
    <input type="text" placeholder="01.11.2026" />
  </div>
  
  <div className={styles.filterGroup}>
    <label>Дата платежа по</label>
    <input type="text" placeholder="30.11.2026" />
  </div>
  
  <div className={styles.filterGroup}>
    <label>Месяц / Отчетный период</label>
    <select>
      <option>Ноябрь 2026</option>
    </select>
  </div>
  
  <button className={styles.updateBtn}>Обновить</button>
</div>

      <div className={styles.summaryCards}>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Общая сумма долга</span>
          <span className={styles.cardValue}>10 000,00 BYN</span>
          <span className={styles.cardSubtext}>По всем лицам и проектам</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Взыскано за текущий месяц</span>
          <span className={styles.cardValue}>4 794,08 BYN</span>
          <span className={styles.cardSubtext}>Поступившие средства</span>
        </div>
        <div className={`${styles.card} ${styles.cardHighlight}`}>
          <span className={styles.cardLabel}>Остаток взысканий</span>
          <span className={styles.cardValue}>5 205,92 BYN</span>
          <span className={styles.cardSubtext}>По состоянию на 30.11.2026</span>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h2>Сумма взысканий по месяцам</h2>
            <p className={styles.chartSubtitle}>За год ≈ 3,63 млн ₽</p>
          </div>
          
          <div className={styles.chartLegend}>
            <span className={styles.legendDot}></span> Взыскано, тыс. ₽
            <span className={styles.legendPeriod}>Январь — декабрь</span>
          </div>

          <div className={styles.chartContainer}>
            <div className={styles.chartBars}>
              {chartData.map((item, index) => (
                <div key={index} className={styles.barWrapper}>
                  <span className={styles.barValue}>{item.value}</span>
                  <div 
                    className={styles.bar} 
                    style={{ height: `${(item.value / maxValue) * 100}%` }}
                  ></div>
                  <span className={styles.barLabel}>{item.month}</span>
                </div>
              ))}
            </div>
          </div>
          <p className={styles.chartFooter}>Примерные данные: суммы указаны для иллюстрации</p>
        </div>

        <div className={styles.quickActions}>
  <h2>Быстрый доступ</h2>
  <div className={styles.actionsList}>
    <Link to="/debtors" className={styles.actionBtn}>Реестр должников</Link>
    <Link to="/debtors/new" className={styles.actionBtn}>Добавить должника</Link>
    <Link to="/payments/new" className={styles.actionBtn}>Новый платеж</Link>
    <Link to="/payments/history" className={styles.actionBtn}>История платежей</Link>
    <Link to="/payments/completed" className={styles.actionBtn}>Завершенные расчеты</Link>
    <Link to="/reports" className={styles.actionBtn}>Данные для статистики</Link>
    <Link to="/reports" className={styles.actionBtn}>Скачать отчет за месяц</Link>
  </div>
</div>
      </div>
    </div>
  );
};