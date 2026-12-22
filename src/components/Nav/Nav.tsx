import { nav, site } from "@/data/content";
import styles from "./Nav.module.scss";

export default function Nav() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.row}`}>
        <a className={styles.brand} href="#top">{site.name}</a>
        <nav aria-label="Sections">
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
