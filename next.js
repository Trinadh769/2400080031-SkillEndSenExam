import Image from "next/image";
import styles from "../styles/student.module.css";

const student = {
  name: "A.Trinadh",
  roll: "2400080031",
  department: "AI & Data Science",
  image: "/profile.jpg"
};

export default function Home() {
  return (
    <div className={styles.card}>
      <Image
        src={student.image}
        width={130}
        height={130}
        className={styles.profile}
        alt="Student Image"
      />

      <h2>{student.name}</h2>
      <p>Roll Number: {student.roll}</p>
      <p>Department: {student.department}</p>
    </div>
  );
}
