import Image from "next/image";
import { about, site } from "@/data/content";
import styles from "./About.module.scss";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className={`wrap ${styles.grid}`}>
        <Image
          className={styles.photo}
          src={site.photo.src}
          width={site.photo.width}
          height={site.photo.height}
          alt={site.photo.alt}
          sizes="(min-width: 64rem) 28rem, (min-width: 48rem) 24rem, 92vw"
        />
        <div>
          <h2 id="about-title" className={styles.title}>About</h2>
          <p className={styles.lead}>{about.lead}</p>
          {about.body.map((text) => (
            <p key={text} className={styles.body}>{text}</p>
          ))}
          <ul className={styles.strengths} aria-label="Strengths">
            {about.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
