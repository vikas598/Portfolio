import { skills } from "@/data/content";
import styles from "./Skills.module.scss";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="section-title">Skills</h2>
        <div className={styles.grid}>
          {skills.map(({ group, items }) => (
            <div key={group} className={styles.group}>
              <h3>{group}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
