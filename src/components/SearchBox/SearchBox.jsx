import styles from "./SearchBox.module.css";
const SearchBox = ({ filter, onFilterChange }) => {
  return (
    <div className={styles.searchBox}>
      <label className={styles.label} htmlFor="search">
        Find contacts by name
      </label>
      <input
        id="search"
        type="text"
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        className={styles.input}
      />
    </div>
  );
};

export default SearchBox;
