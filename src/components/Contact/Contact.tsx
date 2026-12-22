import { contact, hero, site } from "@/data/content";
import { resumeHref } from "@/data/resume";
import CopyButton from "./CopyButton";
import styles from "./Contact.module.scss";

export default function Contact() {
  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className={styles.heading}>{contact.heading}</h2>
        <p className={styles.text}>{contact.text}</p>
        <p className={styles.address}>{site.email}</p>
        <div className={styles.buttons}>
          <a className="button button-primary" href={`mailto:${site.email}`}>{hero.primary}</a>
          <CopyButton text={site.email} />
        </div>
        <ul className={styles.links}>
          <li><a className="text-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="text-link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          {resumeHref && (
            <li><a className="text-link" href={resumeHref} target="_blank" rel="noopener noreferrer">Resume</a></li>
          )}
        </ul>
      </div>
    </section>
  );
}
