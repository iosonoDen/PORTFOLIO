import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { experiences } from '@/content/experience';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--line)] py-16 sm:py-24"
      aria-labelledby="experience-title"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow="Jobs Journey"
            title="My Professional experience."
            description="Below, you'll find a list of all my work experience since I finished secondary school."
          />
        </Reveal>
        <Reveal delay={0.06}>
          <ol className="mt-10 divide-y divide-[var(--line)] rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface)]">
            {experiences.map((role) => (
              <li key={role.id}>
                <article className="grid gap-4 p-6 sm:p-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
                  <div className="flex flex-col gap-1.5 font-mono text-[0.8125rem] text-[var(--accent)]">
                    <p>{role.period}</p>
                    <p>{role.location}</p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-[1.625rem] font-semibold leading-tight tracking-[-0.01em]">
                      {role.role}
                    </h3>
                    <p className="text-[0.9375rem] text-[var(--muted)]">{role.company}</p>
                    {role.summary ? (
                      <p className="mt-1.5 text-base leading-7 text-[var(--muted)]">
                        {role.summary}
                      </p>
                    ) : null}
                    <ul className="mt-1.5 flex flex-col gap-2 text-base leading-7 text-[var(--muted)]">
                      {role.outcomes.map((outcome) => (
                        <li key={outcome} className="flex gap-2.5">
                          <span aria-hidden="true" className="font-mono text-[var(--accent)]">
                            ›
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
