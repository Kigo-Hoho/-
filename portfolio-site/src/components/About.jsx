import { SectionHeading } from "./SectionHeading.jsx";

export function About({ identity, about, metrics }) {
  return (
    <section className="about section shell" id="about" data-reveal>
      <SectionHeading label="关于" title="ABOUT" />
      <div className="about__grid">
        <figure className="about__portrait">
          <img
            src={about.portrait.image}
            alt={about.portrait.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about__content">
          <p className="about__intro">
            {about.intro.replace("{name}", identity.name)}
          </p>
          <h3>
            {about.headline.split("\n").map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h3>
          <div className="about__copy">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="about__contact">
            <div>
              <dt>EMAIL</dt>
              <dd><a href={`mailto:${identity.email}`}>{identity.email}</a></dd>
            </div>
            <div>
              <dt>STATUS</dt>
              <dd>{about.availability}</dd>
            </div>
          </dl>

          <div className="metrics" aria-label="创作方向概览">
            {metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
