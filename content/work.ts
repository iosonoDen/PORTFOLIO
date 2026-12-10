import type { CaseStudy } from '@/types/content';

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
  },
  {
    id: 'website-restaurant',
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
  },
];
