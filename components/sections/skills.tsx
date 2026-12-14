import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { skillIcons } from '@/components/ui/skill-icons';
import { skillGroups } from '@/content/skills';
import type { SkillItem } from '@/types/content';

function SkillTile({ id, label }: SkillItem) {
  const Icon = skillIcons[id];

  return (
    <li className="group relative">
      <span
        role="img"
        aria-label={label}
        className="flex h-[3.75rem] w-[3.75rem] items-center justify-center rounded-[0.625rem] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-[inset_0_-2px_0_var(--line)]"
      >
        <Icon className="h-7 w-7" />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--ink)] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      >
        {label}
      </span>
    </li>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--line)] py-16 sm:py-24"
      aria-labelledby="skills-title"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="Stacks"
            title="Tools I ship with."
            description="Sorted by usage."
          />
        </Reveal>
        <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.06}>
              <article className="grid items-center gap-4 py-6 lg:grid-cols-[13.75rem_minmax(0,1fr)] lg:gap-10">
                <h3 className="text-[1.0625rem] font-medium">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <SkillTile key={item.id} id={item.id} label={item.label} />
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
