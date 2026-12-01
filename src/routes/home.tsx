import styles from "./home.module.css";
import { projects } from "../content/projects";
import { ProjectCard } from "../components/ProjectCard/ProjectCard";

export function meta() {
  return [
    { title: "Brigitta Szikszai | Frontend Developer" },
    {
      name: "description",
      content:
        "The portfolio of Brigitta Szikszai, a frontend developer bridging design and engineering.",
    },
  ];
}

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section aria-labelledby="home-heading">
        <h1 id="home-heading">Brigitta Szikszai</h1>
        <p>Frontend developer bridging design and engineering.</p>
        <a href="#work">View selected work</a>
      </section>

      <section id="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Professional experience</h2>
        <h3>Freelance developer at Wonderbly</h3>
        <p>
          Developing personalised digital products in collaboration with design
          and development teams.
        </p>
        <a href="https://www.wonderbly.com/">Wonderbly website</a>
      </section>

      <section id="work" aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>

      <section id="about" aria-labelledby="about-heading">
        <h2 id="about-heading">About and technical skills</h2>
        <p>
          My background in design informs how I approach frontend development.
        </p>
        <p>Technical skills to be added.</p>
      </section>

      <section id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <ul>
          <li>
            <a href="https://www.linkedin.com/in/brigitta-szikszai/">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/Sziszkabigi">GitHub</a>
          </li>
        </ul>
        <p>Email and CV details to be added.</p>
      </section>
    </div>
  );
}
