import styles from "./Contact.module.css";
import { FaUser, FaPhone } from "react-icons/fa";

const Contact = ({ name, number, onDeleteContact, id }) => {
  return (
    <li className={styles.contactCard}>
      <div className={styles.info}>
        <div className={styles.row}>
          <FaUser className={styles.icon} /> {name}
        </div>
        <div className={styles.row}>
          <FaPhone className={styles.icon} /> {number}
        </div>
      </div>

      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDeleteContact(id)}
      >
        Delete
      </button>
    </li>
  );
};

export default Contact;
