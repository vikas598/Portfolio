import AgentGraph from "@/components/AgentGraph/AgentGraph";
import { hero, site } from "@/data/content";
import { resumeHref } from "@/data/resume";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <div className="wrap">
        <p className={styles.label}>{site.role} · {site.location}</p>
        <h1 id="hero-name" className={styles.name}>
          {site.name.split(" ").map((word) => (
            <span key={word}>{word} </span>
          ))}
        </h1>

        <div className={styles.intro}>
          <div>
            <p className={styles.statement}>{hero.statement}</p>
            <p className={styles.availability}>{hero.availability}</p>
          </div>
          <div className={styles.actions}>
            <div className={styles.buttons}>
              <a className="button button-primary" href={`mailto:${site.email}`}>{hero.primary}</a>
              <a className="button" href="#projects">{hero.secondary}</a>
            </div>
            <ul className={styles.links}>
              <li><a className="text-link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a className="text-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              {resumeHref && (
                <li><a className="text-link" href={resumeHref} target="_blank" rel="noopener noreferrer">Resume</a></li>
              )}
            </ul>
          </div>
        </div>

        <AgentGraph />
      </div>
    </section>
  );
}
