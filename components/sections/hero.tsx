import Image from 'next/image';

import { Container } from '@/components/ui/container';
import { CountUp } from '@/components/ui/count-up';
import { profile } from '@/content/profile';
import { withBasePath } from '@/lib/base-path';

export function Hero() {
  return (
    <section className="py-12 sm:py-20 lg:py-24" aria-labelledby="hero-title">
      <Container className="grid items-stretch gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex flex-col justify-center gap-7">
          <p className="whitespace-pre-line font-mono text-[0.8125rem] leading-6 text-[var(--accent)]">
            {profile.location}
          </p>
          <div>
            <p className="mb-1 text-lg text-[var(--muted)] sm:text-[1.1875rem]">
              Hello, I&apos;m
            </p>
            <h1
              id="hero-title"
              className="text-[clamp(3.25rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-[var(--ink)]"
            >
              {profile.headline}
            </h1>
          </div>
          <p className="max-w-[34rem] text-base leading-7 text-[var(--muted)] sm:text-lg">
            {profile.lede}
          </p>
          <dl className="flex flex-wrap gap-x-14 gap-y-6 border-t border-[var(--line)] pt-7">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                <dt className="font-mono text-xs text-[var(--subtle)]">
                  {stat.label}
                </dt>
                <dd className="text-5xl font-medium leading-none tracking-[-0.03em] tabular-nums text-[var(--ink)]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-[767/895] w-full max-w-[28rem] overflow-hidden rounded-2xl bg-[#c2410c] md:mx-0 md:justify-self-end">
          <Image
            src={withBasePath(profile.photo.src)}
            alt={profile.photo.alt}
            fill
            priority
            unoptimized
            sizes="(min-width: 768px) 460px, 90vw"
            className="object-cover object-center"
          />
        </div>
      </Container>
    </section>
  );
}
