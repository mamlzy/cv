import {
  IconBrandGithub,
  IconBrandGitlab,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
  IconMail,
} from '@tabler/icons-react';

export const socialMedias = [
  {
    title: 'Email',
    Icon: IconMail,
    url: 'mailto:imam.alfarizi.777@gmail.com',
  },
  {
    title: 'GitHub',
    Icon: IconBrandGithub,
    url: 'https://github.com/mamlzy',
  },
  {
    title: 'GitLab',
    Icon: IconBrandGitlab,
    url: 'https://gitlab.com/mamlzy',
  },
  {
    title: 'LinkedIn',
    Icon: IconBrandLinkedin,
    url: 'https://www.linkedin.com/in/mamlzy',
  },
  {
    title: 'X',
    Icon: IconBrandX,
    url: 'https://twitter.com/mamlzy',
  },
  {
    title: 'Instagram',
    Icon: IconBrandInstagram,
    url: 'https://www.instagram.com/mamlzy',
  },
];

export const works = [
  {
    company: 'Sarana Mulya Logistik',
    companyUrl: 'https://www.saranamulyalogisticscorp.com',
    role: 'Full Stack Developer',
    badges: [],
    start: '2022',
    end: null,
    description:
      'Design and build web applications from concept to production: B2B SaaS products with TanStack Start, company websites with Next.js, and Node.js on the back end.',
  },
  {
    company: 'Automate.id',
    companyUrl: 'https://www.linkedin.com/company/automateid',
    role: 'Front End Developer',
    badges: ['Internship'],
    start: '2020',
    end: '2021',
    description:
      'Worked on front-end development with Vue.js and gained hands-on experience building projects.',
  },
];

export const educations = [
  {
    school: 'Indraprasta PGRI University',
    start: '2022',
    end: '2026',
    description: "Bachelor's degree in Informatics Engineering.",
  },
  {
    school: 'SMK Taruna Bhakti',
    start: '2018',
    end: '2021',
    description:
      'Software engineering, with a focus on programming and application development.',
  },
];

export const skills = [
  'TypeScript',
  'JavaScript',
  'React',
  'TanStack Start',
  'Next.js',
  'Node.js',
  'SQL',
];

export const projects = [
  {
    title: 'Inspiry',
    url: 'https://www.inspiryconsultant.com',
    description:
      'Company website for a business consultancy, with a certification tracking feature.',
    techStacks: ['Full Stack Developer', 'TypeScript', 'Next.js', 'Node.js'],
  },
  {
    title: 'WMS',
    url: 'https://wms.neelo.id',
    description:
      'Warehouse management system for tracking inventory, orders and logistics.',
    techStacks: [
      'Full Stack Developer',
      'TypeScript',
      'TanStack Start',
      'Node.js',
    ],
  },
  {
    title: 'LMS',
    url: null,
    description:
      'Logistics management system for managing shipments, deliveries and fleets.',
    techStacks: [
      'Full Stack Developer',
      'TypeScript',
      'TanStack Start',
      'Node.js',
    ],
  },
  {
    title: 'Trello Clone',
    url: null,
    description:
      'Trello-inspired web app for task management and collaboration.',
    techStacks: ['Side Project', 'TypeScript', 'Next.js'],
  },
];
