import type { SkillIconId } from '@/components/ui/skill-icons';

export type PublicPath = `/${string}`;

export type ImageAsset = {
  src: PublicPath;
  alt: string;
  width: number;
  height: number;
};

export type SocialLink = {
  label: 'Email' | 'LinkedIn' | 'GitHub' | 'Instagram';
  href: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type SkillItem = {
  id: SkillIconId;
  label: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: SkillItem[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary?: string;
  outcomes: string[];
};

export type CaseStudyFact = {
  label: string;
  value: string;
};

export type CaseStudy = {
  /** URL slug: the detail page lives at /projects/{id}. */
  id: string;
  title: string;
  description: string;
  href: string;
  image: ImageAsset;
  /** One-line pitch shown under the title on the detail page. */
  tagline: string;
  facts: CaseStudyFact[];
  overview: string[];
  features: string[];
  stack: string[];
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  headline: string;
  lede: string;
  photo: ImageAsset;
  social: SocialLink[];
  stats: Stat[];
};
