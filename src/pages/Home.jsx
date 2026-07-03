import StudentCard from "../components/StudentCard";
import styles from "../styles/Student.module.css";

function Home() {
  const students = [
    {
      id: 1,
      name: "Preeti",
    },
    {
      id: 2,
      name: "Vaibhav",
    },
    {
      id: 3,
      name: "Samiksha",
    },
     {
      id: 4,
      name: "Harshal",
    },
     {
      id: 5,
      name: "Vaibhav",
    },

  ];

  return (
    <div className={styles.container}>
      <h1>Students</h1>

      <div className={styles.grid}>
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;