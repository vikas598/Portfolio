import { featured, projects, site } from "@/data/content";
import WriteFlow from "./WriteFlow";
import styles from "./Projects.module.scss";

function Links({ name, live, code }: { name: string; live?: string; code: string }) {
  return (
    <div className={styles.links}>
      {live && (
        <a className="button button-primary" href={live} target="_blank" rel="noopener noreferrer">
          Live demo<span className="visually-hidden"> of {name}</span>
        </a>
      )}
      <a className="button" href={code} target="_blank" rel="noopener noreferrer">
        Code<span className="visually-hidden"> for {name} on GitHub</span>
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" className="section-title">Projects</h2>

        <article className={styles.featured} aria-labelledby="autoinsight">
          <header className={styles.featuredHead}>
            <div>
              <p className={styles.type}>{featured.type}</p>
              <h3 id="autoinsight" className={styles.featuredName}>{featured.name}</h3>
              <p className={styles.featuredLine}>{featured.oneLine}</p>
            </div>
            <Links name={featured.name} live={featured.live} code={featured.code} />
          </header>

          <ul className={styles.facts}>
            {featured.facts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>

          <div className={styles.featuredBody}>
            <div className={styles.details}>
              {featured.details.map((d) => (
                <div key={d.heading}>
                  <h4>{d.heading}</h4>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
            <WriteFlow />
          </div>

          <p className={styles.stack}>
            {featured.stack.join(" · ")}. {featured.hosting}.
          </p>
        </article>

        {projects.map((project) => (
          <article key={project.slug} className={styles.project} aria-labelledby={project.slug}>
            <div className={styles.projectHead}>
              <p className={styles.type}>{project.type}</p>
              <h3 id={project.slug}>{project.name}</h3>
              <Links name={project.name} live={project.live} code={project.code} />
            </div>
            <div>
              <p className={styles.oneLine}>{project.oneLine}</p>
              <div className={styles.details}>
                {project.details.map((d) => (
                  <div key={d.heading}>
                    <h4>{d.heading}</h4>
                    <p>{d.text}</p>
                  </div>
                ))}
              </div>
              <p className={styles.stack}>{project.stack.join(" · ")}</p>
            </div>
          </article>
        ))}

        <p className={styles.more}>
          <a className="text-link" href={site.github} target="_blank" rel="noopener noreferrer">More on GitHub</a>
        </p>
      </div>
    </section>
  );
}
