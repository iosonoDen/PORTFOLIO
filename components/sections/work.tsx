import Image from 'next/image';

import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { caseStudies } from '@/content/work';
import { withBasePath } from '@/lib/base-path';
import { cn } from '@/lib/cn';

// Five slots, one lit per project: reads as "a few, not dozens".
const SLOTS = 5;

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="border-t border-[var(--line)] py-16 sm:py-24"
      aria-labelledby="work-title"
    >
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="work-title" eyebrow="Projects" title="Current projects." />
          <div aria-hidden="true" className="grid w-48 grid-cols-5 gap-1.5 pb-3">
            {Array.from({ length: SLOTS }, (_, index) => (
              <span
                key={index}
                className={cn(
                  'h-1.5 rounded-sm',
                  index < caseStudies.length
                    ? 'bg-[var(--accent)]'
                    : 'bg-[var(--surface-elevated)]',
                )}
              />
            ))}
          </div>
        </Reveal>
        <div className="mt-12 flex flex-col gap-16 sm:mt-14 sm:gap-[4.5rem]">
          {caseStudies.map((study, index) => (
            <Reveal key={study.id} delay={index * 0.06}>
              <article
                className={cn(
                  'grid items-center gap-8 lg:gap-14',
                  index % 2 === 0
                    ? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'
                    : 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
                )}
              >
                <div
                  className={cn(
                    'rounded-[1.25rem] border border-[var(--line-strong)] bg-[var(--bezel)] p-3.5',
                    index % 2 === 1 && 'lg:order-2',
                  )}
                >
                  <span className="relative block aspect-[1024/489] overflow-hidden rounded-[0.625rem]">
                    <Image
                      src={withBasePath(study.image.src)}
                      alt={study.image.alt}
                      fill
                      sizes="(min-width: 1024px) 700px, 100vw"
                      className="object-cover"
                    />
                  </span>
                </div>
                <div className="flex items-start gap-5">
                  <span className="pt-2.5 font-mono text-[0.8125rem] text-[var(--accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-3.5">
                    <h3 className="text-[2rem] font-semibold leading-tight tracking-[-0.02em]">
                      {study.title}
                    </h3>
                    <p className="text-base leading-7 text-[var(--muted)]">
                      {study.description}
                    </p>
                    <a
                      href={withBasePath(`/projects/${study.id}`)}
                      className="group inline-flex w-fit items-center gap-2 font-medium transition-colors hover:text-[var(--accent)]"
                    >
                      View project
                      <span className="inline-flex text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowIcon />
                      </span>
                      <span className="sr-only">: {study.title}</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
