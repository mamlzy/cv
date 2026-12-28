import { educations, skills, socialMedias, works } from '@/data';

export const site = {
  // Canonical, Open Graph, sitemap and robots URLs all derive from this.
  url: 'https://www.mamlzy.id',
  name: 'Imam Alfarizi Syahputra',
  jobTitle: 'Full Stack Developer',
  title: 'Imam Alfarizi Syahputra - Full Stack Developer',
  tagline:
    'Full Stack Developer building web apps with TypeScript, TanStack Start and Next.js.',
  description:
    'Full Stack Developer in Depok, Indonesia, building web applications with TypeScript, React, TanStack Start, Next.js and Node.js. See my work and projects.',
};

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site.url,
  mainEntity: {
    '@type': 'Person',
    name: site.name,
    url: site.url,
    image: `${site.url}/me.jpeg`,
    jobTitle: site.jobTitle,
    description: site.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Depok',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    worksFor: works
      .filter((work) => !work.end)
      .map((work) => ({
        '@type': 'Organization',
        name: work.company,
        url: work.companyUrl,
      })),
    alumniOf: educations
      .filter((education) => education.end)
      .map((education) => ({
        '@type': 'EducationalOrganization',
        name: education.school,
      })),
    knowsAbout: skills,
    sameAs: socialMedias
      .map((social) => social.url)
      .filter((url) => url.startsWith('https://')),
  },
};
