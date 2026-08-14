import { ArrowRight } from "@phosphor-icons/react";

export function Hero({ identity, hero }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <video
        className="hero__video"
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/hero-background.webp"
        aria-hidden="true"
      >
        <source src="/assets/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__content shell">
        <div className="hero__primary">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">
            {hero.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <a className="text-link" href={hero.cta.href}>
            {hero.cta.label}<ArrowRight weight="bold" aria-hidden="true" />
          </a>
        </div>

        <div className="hero__aside">
          <p>{identity.roles.join(" / ")}</p>
          <p>{hero.statement}</p>
        </div>
      </div>
    </section>
  );
}
