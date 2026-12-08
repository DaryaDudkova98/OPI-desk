import { useState } from 'react';
import { Breadcrumbs } from '../components/ui/breadcrumbs.tsx';
import { Pagination } from '../components/ui/pagination.tsx';
import styles from './debtorRegistry.module.scss';

const mockData = [
  { id: 1, fio: 'Иванов Алексей Петрович', debt: '45 800,00', penalty: '12 500,00', total: '33 300,00', bank: 'Сбербанк', org: 'ООО «Ромашка»' },
  { id: 2, fio: 'Петров Андрей Владимирович', debt: '122,11', penalty: '11,01', total: '111,10', bank: 'ВТБ', org: 'ООО «Василек»' },
  { id: 3, fio: 'Сидоров Дмитрий Андреевич', debt: '38 200,00', penalty: '20 000,00', total: '18 200,00', bank: 'Альфа-Банк', org: 'ООО «Лютик»' },
  { id: 4, fio: 'Смирнова Елена Викторовна', debt: '67 200,00', penalty: '24 000,00', total: '43 200,00', bank: 'Сбербанк', org: 'ООО «Ромашка»' },
  { id: 5, fio: 'Кузнецов Андрей Иванович', debt: '29 300,00', penalty: '9 800,00', total: '19 500,00', bank: 'ВТБ', org: 'ООО «Фиалка»' },
  { id: 6, fio: 'Попова Ольга Николаевна', debt: '15 400,00', penalty: '5 400,00', total: '10 000,00', bank: 'Газпромбанк', org: 'ООО «Ромашка»' },
  { id: 7, fio: 'Васильев Сергей Олегович', debt: '52 800,00', penalty: '31 800,00', total: '21 000,00', bank: 'Сбербанк', org: 'ООО «Ромашка»' },
  { id: 8, fio: 'Соколова Анна Дмитриевна', debt: '21 600,00', penalty: '7 600,00', total: '14 000,00', bank: 'ВТБ', org: 'ООО «Василек»' },
  { id: 9, fio: 'Михайлов Павел Сергеевич', debt: '38 500,00', penalty: '14 500,00', total: '24 000,00', bank: 'Сбербанк', org: 'ООО «Лютик»' },
  { id: 10, fio: 'Новикова Марина Алексеевна', debt: '12 400,00', penalty: '12 400,00', total: '0,00', bank: 'ВТБ', org: 'ООО «Фиалка»' },
];

export const DebtorRegistry = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const totalItems = 248;

  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'реестр должников' }]} />

      <div className={styles.header}>
        <h1>Реестр должников</h1>
        <p className={styles.subtitle}>Количество должников: 10 взыскателей по 10 займам</p>
      </div>

      <div className={styles.filterCard}>
        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <label>Месяц / Отчетный период</label>
            <select>
              <option>Ноябрь 2026</option>
            </select>
          </div>
          <div className={styles.filterGroup}>
            <label>Дата платежа с</label>
            <input type="text" placeholder="01.11.2026" />
          </div>
          <div className={styles.filterGroup}>
            <label>Дата платежа по</label>
            <input type="text" placeholder="30.11.2026" />
          </div>
        </div>

        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <label>Поиск по ФИО должника</label>
            <input type="text" placeholder="Поиск по ФИО должника" />
          </div>
          <div className={styles.filterGroup}>
            <label>Тип поступления</label>
            <select>
              <option>Все</option>
            </select>
          </div>
          <div className={styles.filterGroup}>
            <label>Плательщик</label>
            <select>
              <option>Все</option>
            </select>
          </div>
        </div>

        <div className={styles.filterActions}>
          <button className={styles.applyBtn}>Применить</button>
          <button className={styles.resetBtn}>Сбросить</button>
          <span className={styles.totalCount}>Найдено записей: 248</span>
        </div>
      </div>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ФИО должника</th>
              <th>Долг (BYN)</th>
              <th>Сумма взысканных денег (BYN)</th>
              <th>Остаток (BYN)</th>
              <th>Тип поступления</th>
              <th>Плательщик</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((row) => (
              <tr key={row.id}>
                <td className={styles.fioCell}>{row.fio}</td>
                <td>{row.debt}</td>
                <td>{row.penalty}</td>
                <td>{row.total}</td>
                <td>
                  <span className={styles.badgeBank}>{row.bank}</span>
                </td>
                <td>
                  <span className={styles.badgeOrg}>{row.org}</span>
                </td>
                <td>
                  <button className={styles.actionBtn}>•••</button>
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