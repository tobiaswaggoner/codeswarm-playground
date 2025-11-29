import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Coding Swarm Playground</h1>
          <p>
            Willkommen beim Coding Swarm Playground - einem experimentellen Raum für autonome Code-Generierung und KI-gesteuerte Entwicklung.
            Dieser Workspace wird von intelligenten Agenten verwaltet, die selbstständig Features entwickeln, validieren und deployen.
          </p>
        </div>
      </main>
    </div>
  );
}
