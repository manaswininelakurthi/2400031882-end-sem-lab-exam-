import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Student Profile Portal</h1>
          <p>
            Welcome to the student profile system. View detailed student information including
            name, student ID, department, and university details.
          </p>
        </div>
        <div className={styles.ctas}>
          <Link className={styles.primary} href="/profile">
            View Student Profile
          </Link>
        </div>
      </main>
    </div>
  );
}
