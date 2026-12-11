import { Briefcase, Code2, Compass, FolderKanban, Home, Mail } from 'lucide-react';

// Each view of the portfolio is its own route, shown in the centre panel.
export const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/expertise', label: 'Expertise', icon: Code2 },
  { to: '/background', label: 'Background', icon: Briefcase },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/approach', label: 'Approach', icon: Compass },
  { to: '/contact', label: 'Contact', icon: Mail },
];

// Short list shown on the profile card; the full set lives on the Expertise view.
export const coreSkills = [
  'Node.js',
  'Express',
  'REST APIs',
  'Angular',
  'React',
  'TypeScript',
  'MongoDB',
  'MySQL',
  'Prisma',
  'Jest',
];
