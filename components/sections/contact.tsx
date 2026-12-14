import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { profile } from '@/content/profile';

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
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

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--line)] py-16 sm:py-24"
      aria-labelledby="contact-title"
    >
      <Container>
        <Reveal className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <SectionHeading
            id="contact-title"
            eyebrow="Contacts"
            title="Have a product challenge worth solving?"
            description="If you're interested in my contribution, please email me or download my PDF for further contact details."
          />
          <ul className="border-b border-[var(--line)]">
            {profile.social.map((item) => {
              const external = item.href.startsWith('http');

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between border-t border-[var(--line)] py-5 text-[1.375rem] font-medium transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                    <span className="inline-flex text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowIcon />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
