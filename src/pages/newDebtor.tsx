import { Breadcrumbs } from '../components/ui/breadcrumbs';
import styles from './newDebtor.module.scss';

export const NewDebtor = () => {
  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'создание карточки должника' }]} />

      <div className={styles.header}>
        <h1>Создание карточки должника</h1>
        <p className={styles.subtitle}>ФИО: Иванов Иван Иванович</p>
      </div>

      {/* Первая карточка: Персональные данные */}
      <div className={styles.card}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>ФИО</label>
            <input type="text" defaultValue="Горецкий Александр Владимирович" />
          </div>
          <div className={styles.formGroup}>
            <label>Логин</label>
            <input type="text" defaultValue="Ite123456" />
          </div>
        </div>
      </div>

      {/* Вторая карточка: Судебные и финансовые данные */}
      <div className={styles.card}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>Номер исполнительного производства</label>
            <input type="text" placeholder="б/н" />
          </div>
          <div className={styles.formGroup}>
            <label>Дата исполнительного производства</label>
            <div className={styles.inputWithIcon}>
              <input type="text" defaultValue="06.03.2025" />
              <span className={styles.icon}>📅</span> {/* Заглушка для иконки календаря */}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Основной долг</label>
            <div className={styles.inputWithSuffix}>
              <input type="text" defaultValue="413,60" />
              <span className={styles.suffix}>BYN</span>
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>Сумма госпошлины</label>
            <div className={styles.inputWithSuffix}>
              <input type="text" defaultValue="84,00" />
              <span className={styles.suffix}>BYN</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Пеня</label>
            <div className={styles.inputWithSuffix}>
              <input type="text" defaultValue="334,51" />
              <span className={styles.suffix}>BYN</span>
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>Штраф</label>
            <div className={styles.inputWithSuffix}>
              <input type="text" defaultValue="390,00" />
              <span className={styles.suffix}>BYN</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Общая сумма взыскания</label>
            <div className={styles.inputWithSuffix}>
              <input type="text" defaultValue="1222,11" readOnly className={styles.readOnlyInput} />
              <span className={styles.suffix}>BYN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Кнопки действий */}
      <div className={styles.actions}>
        <button className={styles.saveBtn}>Сохранить</button>
        <button className={styles.cancelBtn}>Отмена</button>
      </div>
    </div>
  );
};