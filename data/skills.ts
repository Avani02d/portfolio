import type { Orbit, SkillGroup } from '@/types';

/** Shown in the centre of the matrix until another field is chosen. */
export const coreSkill: SkillGroup = {
  name: 'Software Engineering',
  summary: 'The habits under everything else: clear structure, sound data structures, and history you can read.',
  items: ['OOP', 'Data Structures & Algorithms', 'SDLC', 'Modular Architecture', 'Git', 'GitHub', 'VS Code'],
  projects: ['shopwise-plus', 'developer-portfolio'],
};

/** Eight fields, in reading order around the centre. */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Programming',
    summary: 'General-purpose languages, from data work to the browser.',
    items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript'],
    projects: ['bike-sharing-demand', 'human-action-detection', 'shopwise-plus'],
  },
  {
    name: 'Frontend Development',
    summary: 'Responsive interfaces built from reusable components.',
    items: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    projects: ['shopwise-plus', 'bike-sharing-demand', 'developer-portfolio'],
  },
  {
    name: 'Backend Development',
    summary: 'APIs that make the decisions and validate what they receive.',
    items: ['Node.js', 'Express.js', 'REST APIs'],
    projects: ['shopwise-plus'],
  },
  {
    name: 'Databases',
    summary: 'Document and relational stores.',
    items: ['MongoDB', 'PostgreSQL', 'Supabase', 'SQL'],
    projects: ['shopwise-plus', 'wealthwise'],
  },
  {
    name: 'Artificial Intelligence',
    summary: 'Language models connected to real data.',
    items: ['LLMs', 'RAG', 'NLP', 'LangGraph', 'Gemini', 'Computer Vision'],
    projects: ['guruos', 'wealthwise'],
  },
  {
    name: 'Machine Learning',
    summary: 'From exploring a dataset to evaluating a trained model.',
    items: ['TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'Predictive Modeling', 'Deep Learning'],
    projects: ['bike-sharing-demand', 'human-action-detection'],
  },
  {
    name: 'Cloud & Deployment',
    summary: 'Automated checks, then a deployment people can open.',
    items: ['Vercel', 'Google Cloud Platform', 'Vertex AI', 'CI/CD'],
    projects: ['shopwise-plus', 'bike-sharing-demand', 'developer-portfolio'],
  },
  {
    name: 'Testing & Security',
    summary: 'Proof that the software works, and that it refuses what it should.',
    items: ['Playwright', 'Postman', 'Lighthouse', 'API Testing', 'Integration Testing', 'End-to-End Testing', 'Authentication', 'RBAC', 'Rate Limiting'],
    projects: ['shopwise-plus'],
  },
];

export const orbits: Orbit[] = [
  {
    name: 'Foundations',
    capabilities: [
      {
        name: 'Problem Solving',
        detail: 'Breaking an open question into parts small enough to build and check.',
        projects: ['shopwise-plus', 'guruos'],
      },
      {
        name: 'Programming',
        detail: 'Working in Python, JavaScript and TypeScript across data, servers and interfaces.',
        projects: ['shopwise-plus', 'bike-sharing-demand'],
      },
      {
        name: 'Data Structures & Algorithms',
        detail: 'Choosing how data is held and searched, such as fuzzy matching in a product search.',
        projects: ['shopwise-plus'],
      },
      {
        name: 'Object-Oriented Programming',
        detail: 'Modelling a problem as clear objects with one responsibility each.',
        projects: [],
      },
    ],
  },
  {
    name: 'Building',
    capabilities: [
      {
        name: 'Full-Stack Development',
        detail: 'Taking a product from interface to database as one piece of work.',
        projects: ['shopwise-plus', 'bike-sharing-demand'],
      },
      {
        name: 'API Development',
        detail: 'Designing REST endpoints with validated input and clear failures.',
        projects: ['shopwise-plus', 'bike-sharing-demand'],
      },
      {
        name: 'Database Management',
        detail: 'Shaping schemas and updates so that data stays correct under load.',
        projects: ['shopwise-plus', 'wealthwise'],
      },
      {
        name: 'System Architecture',
        detail: 'Deciding what each part owns, and how the parts talk to each other.',
        projects: ['shopwise-plus', 'guruos'],
      },
    ],
  },
  {
    name: 'Specialisms',
    capabilities: [
      {
        name: 'Artificial Intelligence',
        detail: 'Retrieval and local language models that answer from a person’s own context.',
        projects: ['guruos', 'wealthwise'],
      },
      {
        name: 'Machine Learning',
        detail: 'Training, comparing and serving predictive models.',
        projects: ['bike-sharing-demand', 'human-action-detection'],
      },
      {
        name: 'Cloud Deployment',
        detail: 'Shipping through continuous integration to serverless hosting.',
        projects: ['shopwise-plus', 'developer-portfolio'],
      },
      {
        name: 'Testing & Automation',
        detail: 'Automated API and browser tests that run on every change.',
        projects: ['shopwise-plus', 'bike-sharing-demand'],
      },
      {
        name: 'Application Security',
        detail: 'Authentication, role-based access and request limits enforced on the server.',
        projects: ['shopwise-plus'],
      },
      {
        name: 'Performance Optimization',
        detail: 'Measuring first, then loading only what the page needs.',
        projects: ['shopwise-plus', 'developer-portfolio'],
      },
    ],
  },
];
