import { Link } from "react-router-dom";
import styles from "../styles/Student.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h2>Student Dashboard</h2>

      <Link to="/">Home</Link>
    </nav>
  );
}

export default Navbar;