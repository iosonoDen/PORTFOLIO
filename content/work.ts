import type { CaseStudy } from '@/types/content';

// Detail-page copy marked "TODO(Den)" is a first draft: confirm or replace it.
export const caseStudies: CaseStudy[] = [
  {
    id: 'marvelist',
    title: 'MARVELIST',
    description:
      'Watch tracker for 100+ Marvel movies and series, in canonical or release order. Mark what you have seen, rate every title and climb the ranks. Available in English and Italian.',
    href: 'https://marvel-ist.vercel.app/',
    image: {
      src: '/images/projects/website-marvelist.webp',
      alt: 'MARVELIST home page with watch progress, rank, filters and a grid of Marvel posters.',
      width: 1024,
      height: 489,
    },
    tagline: 'Every Marvel movie and series, in one watch list.',
    facts: [
      { label: 'Type', value: 'Personal project' },
      // TODO(Den): confirm role and year.
      { label: 'Role', value: 'Design & development' },
      { label: 'Year', value: '2025' },
      { label: 'Languages', value: 'English, Italian' },
    ],
    overview: [
      'Keeping up with the Marvel multiverse means juggling more than a hundred movies and series across studios, phases and timelines. MARVELIST turns that list into a tracker you can actually follow.',
      // TODO(Den): replace with the real story behind the project.
      'Pick a timeline, mark what you have watched and the app always tells you what to watch next, while your rank grows with your progress.',
    ],
    features: [
      'Canonical timeline or release-date order',
      'Filters by type, watch status, universe (MCU, Netflix, Fox, Sony…) and phase',
      '“Next to watch” suggestion based on your progress',
      'Personal rating for every title',
      'Rank system with a shareable rank card',
      'Full English and Italian localisation',
    ],
    // TODO(Den): confirm the stack, this is a guess.
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'zafferano-milano',
    title: 'ZAFFERANO MILANO',
    description:
      'Fine-dining website for "Zafferano Milano", a fictional restaurant. A cinematic intro leads into the dining experience, the menu and a booking page for guests.',
    href: 'https://zafferano-milano.vercel.app/',
    image: {
      src: '/images/projects/website-restaurant.webp',
      alt: 'Zafferano Milano homepage with a plated pasta dish and the restaurant navigation.',
      width: 1024,
      height: 488,
    },
    tagline: 'A fine-dining website for a fictional Milanese restaurant.',
    facts: [
      { label: 'Type', value: 'Concept project' },
      // TODO(Den): confirm role and year.
      { label: 'Role', value: 'Design & development' },
      { label: 'Year', value: '2025' },
      { label: 'Client', value: 'Made-up brand' },
    ],
    overview: [
      'Zafferano Milano is a concept website for an imaginary fine-dining restaurant in Milan, built to explore how a premium brand can feel online.',
      // TODO(Den): replace with the real goals and design choices.
      'A cinematic intro sets the mood, then the site walks guests through the dining experience, the menu and finally the booking page.',
    ],
    features: [
      'Cinematic intro animation',
      'Dinner experience and menu presentation',
      'Booking page for guests',
      'Responsive layout for mobile and desktop',
    ],
    // TODO(Den): confirm the stack, this is a guess.
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  },
];

export function getCaseStudy(id: string) {
  return caseStudies.find((study) => study.id === id);
}
