export interface Role {
  company: string;
  title: string;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM`; omit for the current role. */
  end?: string;
  location?: string;
  highlights: string[];
}

export interface Education {
  school: string;
  degree: string;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM` */
  end: string;
  note?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const resume: {
  summary: string;
  experience: Role[];
  skills: SkillGroup[];
  education: Education[];
} = {
  summary:
    'Software engineer with 3.6+ years building scalable, customer-facing React and Next.js products in healthtech — performance, SEO, and full-stack product engineering.',
  experience: [
    {
      company: 'Bajaj Finserv Health',
      title: 'Software Development Engineer',
      start: '2025-10',
      location: 'Pune, India',
      highlights: [
        'Improved LCP by 56% (10s → 4.4s) with code-splitting, lazy loading and memoization across critical user journeys.',
        'Drove a unified search and booking initiative across 4 squads, serving 160,000+ monthly searches with a no-result rate under 5%.',
        'Built a Next.js dev tool that records cURLs across journeys, cutting P0 debug time from 2 days to under 2 hours.',
        'Architected the React (TypeScript) cart, transaction and order flows processing 43,000+ orders/month with Redux Toolkit.',
      ],
    },
    {
      company: 'Bajaj Finserv Health',
      title: 'Associate Software Development Engineer',
      start: '2024-07',
      end: '2025-10',
      location: 'Pune, India',
      highlights: [
        'Led an SEO initiative growing indexed URLs from 1M to 8M, with ISR-based caching boosting organic traffic.',
        'Owned end-to-end Health Camp journeys for 1,200+ camps/year: on-day ops, queue management and admin dashboards.',
        'Built Node.js backend-for-frontend services orchestrating REST APIs across internal platforms.',
        'Built the Health Risk Analysis journey: questionnaire and lab data drive a 3D body model with preventive test suggestions.',
      ],
    },
    {
      company: 'Bajaj Finserv Health',
      title: 'Software Development Engineer Intern',
      start: '2023-07',
      end: '2024-06',
      highlights: [
        'Architected 5 Next.js microfrontends from a parent repo, enabling independent uptime and release cycles.',
        'Improved performance through lazy loading, code-splitting, response-size reduction and client-side caching.',
        'Launched Hyperlocal Labs, a micro-site service taking tier 2/3 city labs online, with 10+ active customers.',
      ],
    },
    {
      company: 'Zipanier',
      title: 'Founder & Full Stack Developer',
      start: '2022-05',
      end: '2022-12',
      highlights: [
        'Founded a university-funded startup for home delivery from local shops across 3 cities, with 700+ interested partners.',
        'Led 5 developers building the booking site, delivery partner app, inventory management and admin portals on React, Node and MongoDB.',
      ],
    },
  ],
  skills: [
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'SQL', 'C++'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST APIs'] },
    { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Firebase'] },
    { group: 'Tooling', items: ['Azure Pipelines', 'GitHub Actions', 'Docker', 'Nginx', 'OpenTelemetry', 'Webpack', 'Vite'] },
  ],
  education: [
    {
      school: 'Chitkara University',
      degree: 'B.E. Computer Science & Engineering',
      start: '2020-07',
      end: '2024-06',
      note: 'CGPA 9.69',
    },
  ],
};
