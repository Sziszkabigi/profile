import type { Project } from "../../content/projects";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      {project.status && <p>{project.status}</p>}
      {project.caseStudyUrl && (
        <a href={project.caseStudyUrl}>View case study</a>
      )}
    </article>
  );
}
