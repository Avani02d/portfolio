interface Achievement {
  title: string;
  event: string;
  detail: string;
  /** What was built for the event. */
  project: string;
}

export const achievements: Achievement[] = [
  {
    title: 'National Finalist',
    event: 'VOIS Tech Innovation Marathon 2.0',
    detail: 'Selected among the top 75 teams nationwide.',
    project: 'Team project: HealthLink, a health-records platform on Ethereum where patients control consent.',
  },
  {
    title: 'Top 5,000',
    event: 'EY Techathon 6.0',
    detail: 'A national-level technology innovation competition.',
    project:
      'Team project: a multi-agent research assistant for pharmaceutical R&D, built with LangGraph and Google Gemini.',
  },
];

interface Certification {
  title: string;
  issuer: string;
  date?: string;
  /** Set only for a working page from the issuer that shows the credential. */
  url?: string;
}

/** Titles, issuers and dates as listed on the LinkedIn profile and the resume, newest first. */
export const certifications: Certification[] = [
  { title: 'AI Skill Passport', issuer: 'Microsoft Elevate', date: 'October 2026' },
  { title: 'GEN AI Camp Completing Certificate', issuer: 'AlgoUniversity', date: 'July 2026' },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: 'March 2026',
    url: 'https://verify.skilljar.com/c/q8n5sbk9mygd',
  },
  {
    title: 'Build Real World AI Applications with Gemini and Imagen',
    issuer: 'Google Cloud Skills Boost',
    date: 'June 2025',
    url: 'https://www.skills.google/public_profiles/e5b4837f-81f4-4bfe-a999-482edcce0c47/badges/16444516',
  },
  { title: 'Wells Fargo - Software Engineering Job Simulation', issuer: 'Forage', date: 'April 2025' },
  { title: 'Goldman Sachs - Software Engineering Job Simulation', issuer: 'Forage', date: 'October 2024' },
  { title: 'Applied Generative AI', issuer: 'Google Cloud' },
  { title: 'Technical Skill Development and Data Analytics', issuer: 'Vtricks Technologies' },
  { title: 'Innovation and Design Thinking Program', issuer: 'COMED KARES' },
];

export const volunteering = [
  {
    role: 'Team Lead, science and technology',
    organisation: 'All India Council for Technical Education (AICTE)',
    period: 'August 2026 – December 2026',
  },
  {
    role: 'Team Leader, social services',
    organisation: 'National Service Scheme (NSS)',
    period: 'September 2024 – July 2026',
  },
];
