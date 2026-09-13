export function PageIntro({
  number,
  label,
  title,
  accent,
  description,
}: {
  number: string;
  label: string;
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <section className="page-intro shell">
      <p className="eyebrow">
        <span className="accent-text">/{number}</span> {label}
      </p>
      <h1>
        {title}
        <br />
        <span className="muted">{accent}</span>
      </h1>
      <p className="page-description">{description}</p>
    </section>
  );
}
