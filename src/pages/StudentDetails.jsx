import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "../styles/Student.module.css";

function StudentDetails() {
  const { id } = useParams();

  const [student, setStudent] = useState(null);

  useEffect(() => {
    const students = [
      {
        id: 1,
        name: "Preeti",
        course: "Full Stack",
        attendance: "95%",
      },
      {
        id: 2,
        name: "Vaibhav",
        course: "Full Stack",
        attendance: "95%",
      },
      {
        id: 3,
        name: "Samiksha",
         course: "Full Stack",
        attendance: "95%",
      },
       {
        id: 4,
        name: "Harshal",
       course: "Full Stack",
        attendance: "95%",
      },
      {
        id: 5,
        name: "Nandini",
        course: "Full Stack",
        attendance: "95%",
      }
    ];

    const data = students.find((student) => student.id === Number(id));

    setTimeout(() => {
      setStudent(data);
    }, 1000);
  }, [id]);

  if (!student) {
    return (
      <div className={styles.container}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.details}>
        <h1>{student.name}</h1>

        <p>
          <strong>Course:</strong> {student.course}
        </p>

        <p>
          <strong>Attendance:</strong> {student.attendance}
        </p>
      </div>
    </div>
  );
}

export default StudentDetails;