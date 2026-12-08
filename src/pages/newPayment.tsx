import { useState } from 'react';
import { Breadcrumbs } from '../components/ui/breadcrumbs';
import styles from './newPayment.module.scss';

export const NewPayment = () => {
  const [fileFormat, setFileFormat] = useState('csv');
  
  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'новый платеж' }]} />

      <h1 className={styles.pageTitle}>Загрузка нового платежа</h1>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Файл реестра</h2>
        
        <div className={styles.formatSelector}>
          <span className={styles.label}>Формат файла</span>
          {['txt', 'csv', 'excel'].map((format) => (
            <label key={format} className={styles.radioLabel}>
              <input
                type="radio"
                name="fileFormat"
                value={format}
                checked={fileFormat === format}
                onChange={(e) => setFileFormat(e.target.value)}
              />
              <span className={styles.radioCustom}></span>
              {format.toUpperCase()}
            </label>
          ))}
        </div>

        <div className={styles.dropzone}>
          <div className={styles.dropzoneIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
          </div>
          <p className={styles.dropzoneText}>Перетащите файл сюда</p>
          <button className={styles.browseBtn}>Добавить файл</button>
        </div>

        <div className={styles.fileInfo}>
          <div>
            <span className={styles.fileName}>reestr_04_2026.csv</span>
            <span className={styles.fileStatus}>CSV · Файл прочтен, данные доступны ниже</span>
          </div>
          <button className={styles.saveBtn}>Сохранить данные</button>
        </div>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Прочитанные данные</h2>
        <p className={styles.cardSubtitle}>Проверьте данные перед сохранением. Для изменения нажмите на карандаш.</p>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>ФИО (из назначения платежа)</label>
            <div className={styles.inputWithIcon}>
              <input type="text" defaultValue="Горецкий Александр Владимирович" readOnly />
              <button className={styles.editBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Дата платежа</label>
            <div className={styles.inputWithIcon}>
              <input type="text" defaultValue="13.11.2026" readOnly />
              <button className={styles.editBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Наименование банка</label>
            <div className={styles.inputWithIcon}>
              <input type="text" defaultValue="Альфа-Банк" readOnly />
              <button className={styles.editBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Сумма платежа</label>
            <div className={styles.inputWithIcon}>
              <input type="text" defaultValue="1 111,01 BYN" readOnly />
              <button className={styles.editBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Наименование организации</label>
            <div className={styles.inputWithIcon}>
              <input type="text" defaultValue="ООО «Объединенные сети»" readOnly />
              <button className={styles.editBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};