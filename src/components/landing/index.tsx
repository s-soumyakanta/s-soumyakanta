import Link from "next/link";
import styles from "./index.module.css";

const NAME = "S Soumyakanta";

export default function Landing() {
  return (
    <div className={styles.root}>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.stage}>
        <span className={`${styles.tick} ${styles.tl}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.tr}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.bl}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.br}`} aria-hidden="true" />

        <div className={styles.main}>
          <h1 className={styles.name}>{NAME}</h1>
          <p className={styles.tagline}>Full Stack Developer</p>

          <div className={styles.meta}>
            <nav className={styles.actions} aria-label="Pages">
              <Link className={`${styles.btn} ${styles.btnGhost}`} href="/projects">
                Projects
              </Link>
              <Link className={`${styles.btn} ${styles.btnGhost}`} href="/blog">
                Blog
              </Link>
              <Link className={`${styles.btn} ${styles.btnSolid}`} href="/contact">
                Get in touch
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
