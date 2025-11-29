import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Coding Swarm Playground</h1>
        <p>
          Welcome to the Coding Swarm Playground - where autonomous agents collaborate to build software.
        </p>
      </main>
    </div>
  );
}
