export interface SiteConfig {
  name: string;
  url: string;
  email: string;
  founder: {
    name: string;
    role: string;
  };
  title: string;
  description: string;
  locale: string;
  socialImage: string;
}

export const site = {
  // LAUNCH BLOCKERS: replace these three values before production deployment.
  name: 'REPLACE_ME ENGINEERING',
  url: 'https://replace-me.example',
  email: 'replace-me@example.com',
  founder: {
    name: 'Nikodem Wrona',
    role: 'Founder and software engineer',
  },
  title: "Engineering for problems that don't fit a template.",
  description:
    'Europe-based special-project engineering for production AI systems, software platforms, data infrastructure, and technically demanding initiatives.',
  locale: 'en',
  socialImage: '/social-card.png',
} as const satisfies SiteConfig;

export const mailto = `mailto:${site.email}`;
