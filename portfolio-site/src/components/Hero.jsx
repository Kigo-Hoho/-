import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import ParticleText from "./ParticleText/ParticleText.jsx";

export function Hero({ identity, hero }) {
  const [particleReady, setParticleReady] = useState(false);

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
          <div className={`hero__headline${particleReady ? " hero__headline--particle-ready" : ""}`}>
            <h1 id="hero-title">
              {hero.titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <div className="hero__particle-stage" data-trigger="mount" aria-hidden="true">
              <ParticleText
                text={hero.titleLines}
                particleSize={2.2}
                density={4}
                color="#f8fafc"
                highlightColor="#8b5cf6"
                scatter={190}
                gatherDuration={1600}
                stagger={420}
                pointerRepel={42}
                repelRadius={120}
                idleDrift={0.8}
                trigger="mount"
                fontSize="var(--hero-particle-font-size)"
                fontWeight={800}
                fontFamily="Noto Sans SC, sans-serif"
                onReady={() => setParticleReady(true)}
                glow
              />
            </div>
          </div>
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
