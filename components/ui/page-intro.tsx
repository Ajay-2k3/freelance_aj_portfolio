import { AnimatedText } from "@/components/animation/animated-text";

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
        <AnimatedText text={title} />
        <br />
        <AnimatedText text={accent} className="muted" delay={0.14} />
      </h1>
      <p className="page-description">{description}</p>
    </section>
  );
}
