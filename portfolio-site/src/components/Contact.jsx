import { ArrowRight, ArrowUp } from "@phosphor-icons/react";

export function Contact({ identity, contact }) {
  return (
    <footer className="contact" id="contact" data-reveal>
      <div className="contact__veil" aria-hidden="true" />
      <div className="contact__inner shell">
        <div>
          <p className="contact__title" aria-hidden="true">{contact.title}<span>.</span></p>
          <h2 aria-label={contact.heading}>{contact.heading}</h2>
          <p className="contact__statement">{contact.statement}</p>
          <a className="text-link text-link--large" href={identity.emailHref} aria-label={contact.cta.label}>
            {contact.cta.label}<ArrowRight weight="bold" aria-hidden="true" />
          </a>
        </div>
        <div className="contact__details">
          <p>{contact.details.emailLabel}</p>
          <a href={`mailto:${identity.email}`}>{identity.email}</a>
          <span>{contact.details.status}</span>
        </div>
        <a className="back-to-top" href="#top" aria-label="返回顶部"><ArrowUp weight="bold" aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
