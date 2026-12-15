import Link from "next/link";
import CopyEmail from "./copy-email";
import styles from "./ss-contact.module.css";

const EMAIL = "contact@s-soumyakanta.com";

const PROFILES = [
  { label: "GitHub", handle: "s-soumyakanta", href: "https://github.com/s-soumyakanta" },
  { label: "LinkedIn", handle: "in/s-soumyakanta", href: "https://www.linkedin.com/in/s-soumyakanta" },
  { label: "X", handle: "@s_soumyakanta", href: "https://twitter.com/s_soumyakanta" },
  { label: "Bluesky", handle: "s-soumyakanta.com", href: "https://bsky.app/profile/s-soumyakanta.com" },
  { label: "YouTube", handle: "@s-soumyakanta", href: "https://youtube.com/@s-soumyakanta" },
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
          <div className={styles.layout}>
            <section className={styles.primary} aria-labelledby="contact-title">
              <h1 id="contact-title" className={styles.title}>
                Contact
              </h1>
              <p className={styles.intro}>
                Have a project, a role or a question? Email is the best way to reach me.
              </p>

              <a className={styles.address} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>

              <div className={styles.actions}>
                <a className={`${styles.btn} ${styles.btnSolid}`} href={`mailto:${EMAIL}`}>
                  Send an email
                </a>
                <CopyEmail email={EMAIL} className={`${styles.btn} ${styles.btnGhost}`} />
              </div>
            </section>

            <section className={styles.secondary} aria-labelledby="profiles-title">
              <h2 id="profiles-title" className={styles.label}>
                Profiles
              </h2>
              <ul className={styles.profiles}>
                {PROFILES.map((profile) => (
                  <li key={profile.href}>
                    <a
                      className={styles.profile}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={styles.profileName}>{profile.label}</span>
                      <span className={styles.profileHandle}>{profile.handle}</span>
                      <span className={styles.arrow} aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className={styles.back}>
            <Link className={styles.backLink} href="/">
              &larr; Back home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
