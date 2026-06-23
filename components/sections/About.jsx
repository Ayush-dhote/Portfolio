import siteConfig from "@/lib/siteConfig";
import Reveal from "@/components/common/Reveal";
import styles from "./About.module.css";

// Render *word* as a warm accent span.
function renderAccents(text) {
  return text.split(/(\*[^*]+\*)/g).map((chunk, i) => {
    if (chunk.startsWith("*") && chunk.endsWith("*")) {
      return (
        <span className={styles.accent} key={i}>
          {chunk.slice(1, -1)}
        </span>
      );
    }
    return chunk;
  });
}

export default function About() {
  const { kicker, statement, paragraphs, stats } = siteConfig.about;

  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <Reveal as="p" className={styles.kicker}>
          {kicker}
        </Reveal>

        <Reveal as="h2" className={styles.statement} delay={0.05}>
          {renderAccents(statement)}
        </Reveal>

        <div className={styles.body}>
          <div className={styles.paras}>
            {paragraphs.map((p, i) => (
              <Reveal as="p" className={styles.para} key={i} delay={0.05 * i}>
                {p}
              </Reveal>
            ))}
          </div>

          <div className={styles.stats}>
            {stats.map((s, i) => (
              <Reveal className={styles.stat} key={s.label} delay={0.08 * i}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
