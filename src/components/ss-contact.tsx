import Link from "next/link";
import styles from "./ss-contact.module.css";

const EMAIL = "contact@s-soumyakanta.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/s-soumyakanta" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/s-soumyakanta" },
  { label: "X", href: "https://twitter.com/s_soumyakanta" },
  { label: "Bluesky", href: "https://bsky.app/profile/s-soumyakanta.com" },
  { label: "YouTube", href: "https://youtube.com/@s-soumyakanta" },
];

export default function SSContact() {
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
          <span className={styles.crumb}>Contact</span>
        </div>

        <div className={styles.body}>
          <div className={styles.introBlock}>
            <h1 className={styles.title}>Contact</h1>
            <p className={styles.intro}>
              Have a project or a question? Email me and I&apos;ll reply.
            </p>
          </div>

          <div className={styles.scrollArea}>
            <a className={styles.email} href={`mailto:${EMAIL}`}>
              <span className={styles.emailText}>{EMAIL}</span>
              <span className={styles.emailSend} aria-hidden="true">
                Mail
              </span>
            </a>

            <div>
              <h2 className={styles.label}>Elsewhere</h2>
              <ul className={styles.socials}>
                {SOCIALS.map((social) => (
                  <li key={social.href} className={styles.socialItem}>
                    <a
                      className={styles.socialLink}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                      <span className={styles.arrow} aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.back}>
              <Link className={styles.backLink} href="/">
                &larr; Back home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
