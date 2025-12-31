import styles from "./Display.module.css";

const Display = ({ value }) => {
  return (
   <div>
      <input className={styles.display} type="text" value={value} readOnly />
    </div>
  );
};

export default Display;
