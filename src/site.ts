export const site = {
  name: 'Inderpreet Singh',
  role: 'Software Development Engineer',
  description:
    'Software engineer building fast, scalable web products with Next.js, React, NestJS, TypeScript and SQL.',
  intro: [
    'I’m a software engineer with 3.6+ years of experience building customer-facing web products — React and Next.js on the front end, Node.js, NestJS and SQL on the back end, TypeScript throughout.',
    'Currently at Bajaj Finserv Health in Pune, where I focus on web performance, SEO and the search, booking and order journeys.',
  ],
  email: 'inder192002@gmail.com',
  github: 'https://github.com/Inderpreet02',
  // Leave empty to hide the link.
  linkedin: 'https://www.linkedin.com/in/inderpreet-singh-in',
};

export const socials = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
].filter((social) => social.href);
