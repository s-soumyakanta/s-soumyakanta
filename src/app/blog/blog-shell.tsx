import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ss-blog.module.css";

// The site's matte frame: brand + crumb on top, scrolling content below.
export default function BlogShell({
  intro,
  back,
  children,
}: {
  intro?: ReactNode;
  back: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <div className={styles.root}>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.stage}>
        <span className={`${styles.tick} ${styles.tl}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.tr}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.bl}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.br}`} aria-hidden="true" />

        <div className={styles.head}>
          <Link className={styles.brand} href="/">
            S Soumyakanta
          </Link>
          <Link className={styles.crumb} href="/blog">
            Blog
          </Link>
        </div>

        <div className={styles.body}>
          {intro && <div className={styles.introBlock}>{intro}</div>}

          <div className={styles.scrollArea}>
            {children}

            <div className={styles.back}>
              <Link className={styles.backLink} href={back.href}>
                &larr; {back.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
