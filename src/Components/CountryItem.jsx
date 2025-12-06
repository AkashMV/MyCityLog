import styles from "./CountryItem.module.css";
import { Link } from "react-router-dom";

function CountryItem({ country }) {
  return (
    <li className={styles.countryItem}>
      <Link>
      <span>{country.emoji}</span>
      <span>{country.country}</span>
    </Link>
    </li>
  );
}

export default CountryItem;
