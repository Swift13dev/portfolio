import { projects } from "../data/profile";

function ProjectsPage() {
  return (
    <div className="page">
      <section className="content-section">
        <p className="section-label">Projects</p>
        <h2 className="page-title">Selected Work</h2>
        <p className="page-intro">
          A collection of academic and practical builds centered around AI,
          sustainability, and software problem-solving.
        </p>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-card__content">
                <p className="project-card__eyebrow">{project.subtitle}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__tags">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProjectsPage;
