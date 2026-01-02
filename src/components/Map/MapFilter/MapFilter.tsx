import type { MapFilterProps } from "../../../types/types";
import styles from "./MapFilter.module.scss";

const MapFilter: React.FC<MapFilterProps> = ({ value, onChange }) => {
  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Фільтр за інтересами..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
      />
    </div>
  );
};

export default MapFilter;
