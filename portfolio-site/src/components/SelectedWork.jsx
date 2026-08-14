import { ArrowUpRight } from "@phosphor-icons/react";
import { SectionHeading } from "./SectionHeading.jsx";

export function SelectedWork({ projects }) {
  return (
    <section className="work section shell" id="work" data-reveal>
      <SectionHeading
        label="精选项目"
        title="SELECTED WORK"
        action={
          <p className="section-note">CONCEPT PROJECTS / EDITABLE CONTENT</p>
        }
      />
      <div className="work__grid">
        {projects.map((project) => (
          <a
            className="project-card"
            href={project.image}
            target="_blank"
            rel="noreferrer"
            aria-label={`查看项目 ${project.title}`}
            key={project.title}
          >
            <img src={project.displayImage} alt={project.alt} loading="lazy" decoding="async" />
            <span className="project-card__index">{project.index}</span>
            <span className="project-card__meta">
              <span>
                <strong>{project.title}</strong>
                <b>{project.chineseTitle}</b>
                <small>{project.category}</small>
              </span>
              <ArrowUpRight weight="bold" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
