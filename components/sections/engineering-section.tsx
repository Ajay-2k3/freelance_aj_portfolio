import { AnimatedText } from "@/components/animation/animated-text";
import { Plus } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/animation/reveal";
export function EngineeringSection() {
  return (
    <section className="section shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">04 / Beneath the interface</p>
          <h2>
            <AnimatedText text="One system." />
            <br />
            <AnimatedText
              text="Every layer considered."
              className="muted"
              delay={0.12}
            />
          </h2>
        </div>
        <p>
          Technology chosen around the requirement.
          <br />
          Expand a tool to see its role.
        </p>
      </div>
      <div className="engineering-grid">
        {skillGroups.map((group, index) => (
          <Reveal delay={index * 0.06} key={group.title}>
            <div className="engineering-group">
              <span className="eyebrow">/0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div>
                {group.items.map((item) => (
                  <details key={item.name}>
                    <summary>
                      {item.name}
                      <Plus size={14} />
                    </summary>
                    <p>{item.detail}</p>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
