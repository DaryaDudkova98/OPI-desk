import { useState } from 'react';
import { Breadcrumbs } from '../components/ui/breadcrumbs';
import { Pagination } from '../components/ui/pagination';
import styles from './historyPayments.module.scss';

// Фейковые данные для таблицы
const mockData = [
  { id: 1, date: '13.11.2026', fio: 'Горецкий А.В.', amount: '1 111,01 BYN', bank: 'Альфа-Банк', org: 'ООО «Объединенные сети»' },
  { id: 2, date: '12.10.2023', fio: 'Петрова А.С.', amount: '12 500,00 ₽', bank: 'Альфа-Банк', org: 'ООО «Хороший интернет»' },
  { id: 3, date: '11.10.2023', fio: 'Смирнов Д.В.', amount: '8 750,00 ₽', bank: 'ВТБ', org: 'ООО «Террант»' },
  { id: 4, date: '11.10.2023', fio: 'Кузнецов Е.А.', amount: '23 400,00 ₽', bank: 'Сбербанк', org: 'ООО «Объединенные сети»' },
  { id: 5, date: '10.10.2023', fio: 'Соколов М.П.', amount: '5 600,00 ₽', bank: 'Газпромбанк', org: 'ООО «Хороший интернет»' },
  { id: 6, date: '10.10.2023', fio: 'Попова Н.В.', amount: '31 200,00 ₽', bank: 'Альфа-Банк', org: 'ООО «Террант»' },
  { id: 7, date: '09.10.2023', fio: 'Васильев А.Н.', amount: '18 900,00 ₽', bank: 'ВТБ', org: 'ООО «Объединенные сети»' },
];

export const HistoryPayments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const totalItems = 1245;

  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'история платежей' }]} />

      <div className={styles.header}>
        <h1>История платежей</h1>
        <p className={styles.subtitle}>Всего записей: 1 245</p>
      </div>

      {/* Блок фильтров */}
      <div className={styles.filterCard}>
        {/* Поле поиска */}
        <div className={styles.searchWrapper}>
          <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Поиск по ФИО..." className={styles.searchInput} />
        </div>

        {/* Фильтры в ряд */}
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
            <label>Наименование банка</label>
            <select>
              <option>Все банки</option>
            </select>
          </div>
          <div className={styles.filterGroup}>
            <label>Наименование организации</label>
            <select>
              <option>Все организации</option>
            </select>
          </div>
        </div>

        {/* Кнопки */}
        <div className={styles.filterActions}>
          <button className={styles.applyBtn}>Применить</button>
          <button className={styles.resetBtn}>Сбросить</button>
        </div>
      </div>

      {/* Таблица */}
      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Дата платежа</th>
              <th>ФИО</th>
              <th>Сумма</th>
              <th>Наименование банка</th>
              <th>Наименование организации</th>
              <th></th> {/* Колонка для иконки действий */}
            </tr>
          </thead>
          <tbody>
            {mockData.map((row) => (
              <tr key={row.id}>
                <td>{row.date}</td>
                <td>{row.fio}</td>
                <td>{row.amount}</td>
                <td>{row.bank}</td>
                <td>{row.org}</td>
                <td>
                  <button className={styles.actionBtn}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="1"></circle>
                      <circle cx="19" cy="12" r="1"></circle>
                      <circle cx="5" cy="12" r="1"></circle>
                    </svg>
                  </button>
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