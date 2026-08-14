import { SectionHeading } from "./SectionHeading.jsx";

export function Capabilities({ capabilities }) {
  return (
    <section className="capabilities section shell" id="capabilities" data-reveal>
      <SectionHeading label="个人优势" title="CAPABILITIES" />
      <div className="capabilities__grid">
        {capabilities.map((capability) => (
          <article className="capability-card" aria-label={`${capability.title} 能力`} key={capability.title}>
            <img src={capability.image} alt="" style={{ objectPosition: capability.imagePosition }} loading="lazy" decoding="async" />
            <span className="capability-card__index">{capability.index}</span>
            <p className="capability-card__english">{capability.englishTitle}</p>
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
