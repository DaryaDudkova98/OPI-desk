import { useState } from 'react';
import { Breadcrumbs } from '../components/ui/breadcrumbs';
import { Pagination } from '../components/ui/pagination';
import styles from './completedPayments.module.scss';

const mockData = [
  { id: 1, fio: 'Иванов Алексей Петрович', debt: '45 800,00', total: '45 800,00', type: 'Ethernet', provider: 'Объединенные сети' },
  { id: 2, fio: 'Горецкий Александр Владимирович', debt: '1222,11', total: '1222,11', type: 'LTE', provider: 'Объединенные сети' },
  { id: 3, fio: 'Лебедев Иван Михайлович', debt: '33 700,00', total: '33 700,00', type: 'Ethernet', provider: 'Террант' },
  { id: 4, fio: 'Самойлова Татьяна Олеговна', debt: '16 800,00', total: '16 800,00', type: 'LTE', provider: 'Объединенные сети' },
  { id: 5, fio: 'Егоров Роман Викторович', debt: '58 400,00', total: '58 400,00', type: 'Ethernet', provider: 'Хороший интернет' },
];

export const CompletedPayments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const totalItems = 248;

  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'завершенные платежи' }]} />

      <div className={styles.filterCard}>
        <h2 className={styles.cardTitle}>Завершенные платежи</h2>
        
        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <label>Дата платежа с</label>
            <input type="text" defaultValue="01.11.2026" />
          </div>
          <div className={styles.filterGroup}>
            <label>Дата платежа по</label>
            <input type="text" defaultValue="30.11.2026" />
          </div>
          <div className={styles.filterGroup}>
            <label>Месяц / Отчетный период</label>
            <select>
              <option>Ноябрь 2026</option>
            </select>
          </div>
          
          <div className={styles.filterActions}>
            <button className={styles.applyBtn}>Применить</button>
            <button className={styles.resetBtn}>Сбросить</button>
          </div>
        </div>
      </div>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ФИО должника</th>
              <th>Долг (BYN)</th>
              <th>Сумма взысканная всего (BYN)</th>
              <th>Тип подключения</th>
              <th>Провайдер</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((row) => (
              <tr key={row.id}>
                <td className={styles.fioCell}>{row.fio}</td>
                <td>{row.debt}</td>
                <td>{row.total}</td>
                <td>
                  <span className={`${styles.badge} ${row.type === 'Ethernet' ? styles.badgeGreen : styles.badgeBlue}`}>
                    {row.type}
                  </span>
                </td>
                <td>
                  <span className={styles.providerBadge}>{row.provider}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(totalItems / itemsPerPage)}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(val: number) => { setItemsPerPage(val); setCurrentPage(1); }}
        />
      </div>
    </div>
  );
};