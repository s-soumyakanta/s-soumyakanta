import Link from "next/link";
import styles from "./ss-projects.module.css";

const SITE = "https://www.touchtyping.online";
const CERTIFICATION_URL = `${SITE}/certification`;
const MY_CERTIFICATE_URL = `${SITE}/certificate/32df9b82-6d28-4658-a6c4-ae6549ff36d8`;

export default function SSProjects() {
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
          <span className={styles.crumb}>Projects</span>
        </div>

        <div className={styles.body}>
          <div className={styles.introBlock}>
            <h1 className={styles.title}>Projects</h1>
            <p className={styles.intro}>Things I&apos;ve built and maintain.</p>
          </div>

          <div className={styles.scrollArea}>
            <article className={styles.project} aria-labelledby="project-touchtyping">
              <div className={styles.info}>
                <div className={styles.identity}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, served as-is */}
                  <img
                    className={styles.icon}
                    src="/images/projects/touchtyping-icon.png"
                    alt=""
                    width={44}
                    height={44}
                  />
                  <div>
                    <h2 id="project-touchtyping" className={styles.name}>
                      Touch Typing Online
                    </h2>
                    <a
                      className={styles.domain}
                      href={SITE}
                      target="_blank"
                      rel="noopener"
                    >
                      www.touchtyping.online
                    </a>
                  </div>
                </div>

                <p className={styles.desc}>
                  Learn to type, practice with real tests, and earn a free typing certificate.
                </p>

                <div className={styles.actions}>
                  <a
                    className={`${styles.btn} ${styles.btnSolid}`}
                    href={SITE}
                    target="_blank"
                    rel="noopener"
                  >
                    Visit site
                  </a>
                  <a
                    className={`${styles.btn} ${styles.btnGhost}`}
                    href={CERTIFICATION_URL}
                    target="_blank"
                    rel="noopener"
                  >
                    Get a free certificate
                  </a>
                </div>
              </div>

              {/* My own certificate, linked to its live page on touchtyping.online,
                  with descriptive alt text so the image helps the product's search. */}
              <figure className={styles.cert}>
                <a
                  className={styles.certFrame}
                  href={MY_CERTIFICATE_URL}
                  target="_blank"
                  rel="noopener"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, served as-is */}
                  <img
                    className={styles.certImage}
                    src="/touch-typing-certificate-s-soumyakanta.png"
                    alt="S Soumyakanta's typing certificate from Touch Typing Online: 31 words per minute at 100% accuracy"
                    width={392}
                    height={272}
                    loading="lazy"
                  />
                </a>
                <figcaption className={styles.caption}>
                  <span>My typing certificate</span>
                  <a href={MY_CERTIFICATE_URL} target="_blank" rel="noopener">
                    View it live <span aria-hidden="true">&#8599;</span>
                  </a>
                </figcaption>
              </figure>
            </article>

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
