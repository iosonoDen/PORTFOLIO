import type { SkillGroup } from '@/types/content';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: [
      { id: 'typescript', label: 'TypeScript' },
      { id: 'javascript', label: 'JavaScript' },
      { id: 'python', label: 'Python' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { id: 'react', label: 'React' },
      { id: 'nextjs', label: 'Next.js' },
      { id: 'angular', label: 'Angular' },
      { id: 'vue', label: 'Vue.js' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'html5', label: 'HTML5' },
      { id: 'css3', label: 'CSS3' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    items: [
      { id: 'nodejs', label: 'Node.js' },
      { id: 'mysql', label: 'MySQL' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    items: [
      { id: 'git', label: 'Git' },
      { id: 'github', label: 'GitHub' },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    items: [
      { id: 'figma', label: 'Figma' },
      { id: 'canva', label: 'Canva' },
    ],
  },
  {
    id: 'practices',
    title: 'Practices',
    items: [
      { id: 'agile', label: 'Agile/Scrum' },
      { id: 'regression', label: 'Regression Testing' },
      { id: 'user-centered', label: 'User-Centered Design' },
    ],
  },
];
