import Image from 'next/image';

import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { aboutPhoto, aboutStory } from '@/content/site';
import { withBasePath } from '@/lib/base-path';

export function About() {
  return (
    <section
      id="about"
      className="crt relative flex min-h-[54rem] items-end border-t border-[var(--line)] md:items-center"
      aria-labelledby="about-title"
    >
      <Image
        src={withBasePath(aboutPhoto.src)}
        alt={aboutPhoto.alt}
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-[60%_center]"
      />
      {/* Neutral scrim so the story reads over the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,10,9,0.95)_0%,rgba(10,10,9,0.85)_55%,rgba(10,10,9,0.35)_100%)] md:bg-[linear-gradient(90deg,rgba(10,10,9,0.94)_0%,rgba(10,10,9,0.86)_38%,rgba(10,10,9,0.35)_68%,rgba(10,10,9,0.1)_100%)]"
      />
      <Container className="relative z-[1] py-16 sm:py-24">
        <Reveal className="flex max-w-[35rem] flex-col gap-6">
          <SectionHeading
            id="about-title"
            eyebrow="About Me"
            title="From spectator to digital architect."
          />
          <div className="space-y-[1.125rem] text-base leading-7 text-[#d6d1c9] sm:text-[1.0625rem]">
            {aboutStory.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
