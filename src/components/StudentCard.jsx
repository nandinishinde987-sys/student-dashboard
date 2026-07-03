import { Link } from "react-router-dom";
import styles from "../styles/Student.module.css";

function StudentCard({ student }) {
  return (
    <div className={styles.card}>
      <h3>{student.name}</h3>

      <Link to={`/students/${student.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default StudentCard;