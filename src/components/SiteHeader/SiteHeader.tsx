import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.skipLink} href="#main-content">
        Skip to main content
      </a>
      <a href="/">Brigitta Szikszai</a>
      <nav aria-label="Main navigation">
        <ul className={styles.links}>
          <li>
            <a href="/#experience">Experience</a>
          </li>
          <li>
            <a href="/#work">Work</a>
          </li>
          <li>
            <a href="/#about">About</a>
          </li>
          <li>
            <a href="/#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
