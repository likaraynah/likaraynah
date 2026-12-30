import { projects } from "../data/site.js";

export default function Projects() {
  return (
    <div className="stack-page">
      <div className="section-heading">
        <p className="eyebrow">Projects · โปรเจกต์</p>
        <h1>
          My recent <span>works</span>
        </h1>
        <p>เว็บแอปภาษาไทยที่เปิดใช้ได้จริง พร้อมลิงก์เดโมและซอร์สบน GitHub</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-banner" aria-hidden="true">
              <span>{project.name}</span>
            </div>
            <div className="project-body">
              <h2>{project.name}</h2>
              <p>{project.blurb}</p>
              <ul className="tag-row">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="project-actions">
                <a className="btn primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                  Demo
                </a>
                <a className="btn ghost" href={project.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
