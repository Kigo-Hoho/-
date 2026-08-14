export function SectionHeading({ label, title, action }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-heading__title" aria-hidden="true">
          {title}<span>.</span>
        </p>
        <h2 aria-label={label}>{label}</h2>
      </div>
      {action}
    </div>
  );
}
