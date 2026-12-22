import { experience } from "@/data/content";
import styles from "./Experience.module.scss";

export default function Experience() {
  const { placement, sih, education, certifications } = experience;

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="section-title">Experience and wins</h2>

        <article className={styles.placement}>
          <header>
            <h3>{placement.title}</h3>
            <p className={styles.meta}>{placement.org} · {placement.dates}</p>
          </header>
          <ol className={styles.steps} aria-label="Roles held, in order">
            {placement.steps.map((step) => (
              <li key={step.role}>
                <strong>{step.role}</strong>
                <span>{step.when}</span>
              </li>
            ))}
          </ol>
          <ul className={styles.points}>
            {placement.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <div className={styles.row}>
          <article className={styles.win}>
            <h3>{sih.title}</h3>
            <p className={styles.meta}>{sih.org}</p>
            <p>{sih.text}</p>
          </article>
          <article>
            <h3>{education.title}</h3>
            <p className={styles.meta}>{education.org} · {education.dates}</p>
            <p>{education.result}</p>
          </article>
          <article>
            <h3>Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c} className={styles.cert}>{c}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
