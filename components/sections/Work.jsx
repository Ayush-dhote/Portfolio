import siteConfig from "@/lib/siteConfig";
import Reveal from "@/components/common/Reveal";
import styles from "./Work.module.css";

export default function Work() {
  const { kicker, heading, projects } = siteConfig.work;

  return (
    <section className={styles.section} id="work">
      <div className={styles.inner}>
        <div className={styles.head}>
          <Reveal as="p" className={styles.kicker}>
            {kicker}
          </Reveal>
          <Reveal as="h2" className={styles.heading} delay={0.05}>
            {heading}
          </Reveal>
        </div>

        <div className={styles.stack}>
          {projects.map((p, i) => (
            <article
              className={styles.card}
              key={p.title}
              style={{ "--accent": p.accent, "--i": i }}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardTop}>
                  <span className={styles.cardCat}>{p.category}</span>
                  <span className={styles.cardYear}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardCopy}>{p.description}</p>

                <div className={styles.tags}>
                  {p.tags.map((t) => (
                    <span className={styles.tag} key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                {p.certLinks?.length ? (
                  <div className={styles.certBtns}>
                    {p.certLinks.map((c) => (
                      <a
                        key={c.href}
                        className={styles.certBtn}
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.label}
                        <svg
                          viewBox="0 0 24 24"
                          width="14"
                          height="14"
                          aria-hidden="true"
                        >
                          <path
                            d="M7 17L17 7M9 7h8v8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>

              <span className={styles.glow} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
