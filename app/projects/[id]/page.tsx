import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { EmailFab } from '@/components/layout/email-fab';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { SkipLink } from '@/components/layout/skip-link';
import { CursorGlow } from '@/components/motion/cursor-glow';
import { RevealObserver } from '@/components/motion/reveal-observer';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { caseStudies, getCaseStudy } from '@/content/work';
import { withBasePath } from '@/lib/base-path';

type Params = Promise<{ id: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ id: study.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const study = getCaseStudy((await params).id);

  if (!study) {
    return {};
  }

  const images = [
    {
      url: study.image.src,
      width: study.image.width,
      height: study.image.height,
      alt: study.image.alt,
    },
  ];

  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: `/projects/${study.id}` },
    openGraph: {
      title: study.title,
      description: study.description,
      url: `/projects/${study.id}`,
      images,
    },
    twitter: { title: study.title, description: study.description, images },
  };
}

const eyebrow =
  'text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] sm:text-xs sm:tracking-[0.18em]';

export default async function ProjectPage({ params }: { params: Params }) {
  const { id } = await params;
  const index = caseStudies.findIndex((study) => study.id === id);

  if (index === -1) {
    notFound();
  }

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <SkipLink />
      <RevealObserver />
      <CursorGlow />
      <SiteHeader />
      <EmailFab />
      <main id="top">
        <article aria-labelledby="project-title">
          <Container className="pb-10 pt-10 sm:pb-16 sm:pt-20">
            <a
              href={withBasePath('/#work')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span aria-hidden="true">←</span> All projects
            </a>
            <p className={`${eyebrow} mt-8 sm:mt-12`}>Project</p>
            <h1
              id="project-title"
              className="mt-3 text-[2.6rem] font-semibold leading-none tracking-[-0.06em] sm:mt-4 sm:text-8xl sm:tracking-[-0.07em]"
            >
              {study.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:mt-6 sm:text-2xl sm:leading-9">
              {study.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={study.href}>
                Visit site <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            </div>
          </Container>

          <Container>
            <div className="relative overflow-hidden border border-[var(--line)] bg-[var(--surface-elevated)]">
              <Image
                src={withBasePath(study.image.src)}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                sizes="(min-width: 1440px) 1344px, 100vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </Container>

          <Container className="py-16 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
              <Reveal>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-1">
                  {study.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-base font-semibold text-[var(--ink)]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <div className="space-y-14 sm:space-y-20">
                <Reveal>
                  <section aria-labelledby="overview-title">
                    <h2 id="overview-title" className={eyebrow}>
                      Overview
                    </h2>
                    <div className="mt-4 max-w-3xl space-y-5 text-lg leading-8 text-[var(--ink)] sm:text-xl sm:leading-9">
                      {study.overview.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                </Reveal>

                <Reveal>
                  <section aria-labelledby="features-title">
                    <h2 id="features-title" className={eyebrow}>
                      Key features
                    </h2>
                    <ul className="mt-4 grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                      {study.features.map((feature) => (
                        <li
                          key={feature}
                          className="bg-[var(--surface)] p-5 text-[0.95rem] leading-7 text-[var(--muted)] sm:p-6"
                        >
                          <span aria-hidden="true" className="mr-2 text-[var(--accent-strong)]">
                            →
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>

                <Reveal>
                  <section aria-labelledby="stack-title">
                    <h2 id="stack-title" className={eyebrow}>
                      Built with
                    </h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-[var(--line)] bg-white/[0.03] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              </div>
            </div>
          </Container>
        </article>

        {next.id !== study.id ? (
          <nav
            aria-label="Next project"
            className="border-t border-[var(--line)] bg-[var(--surface)]"
          >
            <Container>
              <a
                href={withBasePath(`/projects/${next.id}`)}
                className="group flex flex-col gap-2 py-12 sm:py-20"
              >
                <span className="text-sm font-semibold text-[var(--muted)]">
                  Next project
                </span>
                <span className="inline-flex items-center gap-4 text-3xl font-semibold tracking-[-0.05em] transition-colors group-hover:text-[var(--accent-strong)] sm:text-6xl">
                  {next.title}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </span>
              </a>
            </Container>
          </nav>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
