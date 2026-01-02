import styles from "./MapLoading.module.scss";

const MapLoading = () => {
  return (
    <div className={styles.overlay}>
      <div className={styles.spinner}></div>
      <p className={styles.text}>Завантаження користувачів...</p>
    </div>
  );
};

export default MapLoading;
