import AccordionGallery from "./AccordionGallery/AccordionGallery.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function SelectedWork({ projects, onProjectSelect }) {
  const items = projects.map(project => ({
    image: project.displayImage,
    alt: project.alt,
    label: `${project.title} / ${project.chineseTitle}`,
    project,
  }));

  return (
    <section className="work section shell" id="work" data-reveal>
      <SectionHeading
        label={"精选项目"}
        title="SELECTED WORK"
        action={<p className="section-note">CONCEPT PROJECTS / EDITABLE CONTENT</p>}
      />
      <AccordionGallery
        items={items}
        defaultIndex={1}
        ariaLabel="绮鹃€夐」鐩氦浜掔敾寤?"
        accentColor="#c7ff00"
        overlayColor="#050505"
        textColor="#f2f2ef"
        height={640}
        gap={14}
        radius={0}
        expandRatio={0.52}
        duration={0.6}
        ease="power3.out"
        parallax={0.5}
        tilt={8}
        stagger={0.06}
        trigger="hover"
        grayscale
        className="work__accordion"
        onSelect={(item, index) => onProjectSelect?.(item.project, index)}
        renderLabel={({ project }) => (
          <span className="work-project__content">
            <span className="project-card__index">{project.index}</span>
            <span className="project-card__meta">
              <span>
                <strong>{project.title}</strong>
                <b>{project.chineseTitle}</b>
                <small>{project.category}</small>
              </span>
            </span>
          </span>
        )}
      />
    </section>
  );
}
