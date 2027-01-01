import type { Project } from '@/types';
import shopwiseDesktop from '@/public/images/projects/shopwise/desktop.webp';
import shopwiseTablet from '@/public/images/projects/shopwise/tablet.webp';
import shopwiseMobile from '@/public/images/projects/shopwise/mobile.webp';
import bikeDesktop from '@/public/images/projects/bike-demand/desktop.webp';
import bikeTablet from '@/public/images/projects/bike-demand/tablet.webp';
import bikeMobile from '@/public/images/projects/bike-demand/mobile.webp';
import portfolioDesktop from '@/public/images/projects/portfolio/desktop.webp';
import portfolioTablet from '@/public/images/projects/portfolio/tablet.webp';
import portfolioMobile from '@/public/images/projects/portfolio/mobile.webp';
import knnMatrix from '@/public/images/projects/human-action/confusion-matrix-knn.webp';

/** The curated list. A new public repository never appears on the site until it is added here. */
export const projects: Project[] = [
  {
    slug: 'shopwise-plus',
    title: 'Shopwise+',
    category: 'AI-powered e-commerce platform',
    status: 'Live',
    summary:
      'A complete online shop whose search understands “bags for a 16 inch laptop”, whose comparison explains its advice, and whose products can be turned in 3D.',
    problem:
      'People shopping online know what they need, but not always what it is called, and a flat picture says little about an object.',
    solution:
      'A storefront, API, database and admin area in one project. Search reads everyday language, including budgets, sizes and typing mistakes. Recommendations follow what a visitor looked at, and six products open in an interactive 3D view.',
    features: [
      'Shopping assistant that answers from the catalog',
      'Natural-language product search with budgets, features and typo tolerance',
      'Personalised recommendations and similar products',
      'Side-by-side comparison of two to four products',
      'Cart, coupons, cash-on-delivery checkout, reviews and order history',
      'Admin area for products, stock, orders, customers, coupons and sales analytics',
      'Role-based access control',
    ],
    challenges: [
      {
        title: 'Selling the last item only once',
        detail:
          'Checking stock and taking it happen in a single database step, so two simultaneous orders cannot both succeed.',
      },
      {
        title: 'Request limits on serverless hosting',
        detail:
          'Each function instance has its own memory, so limits are counted in the database and hold across all of them.',
      },
      {
        title: 'Trusting nothing from the browser',
        detail:
          'The server calculates every total in whole paise and reads roles from the database on each request, so a removed role stops working at once.',
      },
    ],
    architecture: [
      { name: 'React client', detail: 'Built with Vite, served from Vercel’s network' },
      { name: 'Vercel function', detail: 'One entry point for everything under /api' },
      { name: 'Express API', detail: 'Routes, rules and services; decides prices, stock and access' },
      { name: 'MongoDB Atlas', detail: 'Products, orders, stock history and request counters' },
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Three.js', 'Playwright', 'GitHub Actions', 'Vercel'],
    featured: true,
    screenshots: {
      desktop: { src: shopwiseDesktop, alt: 'Shopwise+ homepage on a desktop, with wireless headphones shown in 3D' },
      tablet: { src: shopwiseTablet, alt: 'Shopwise+ homepage on a tablet, with product details beside the headphones' },
      mobile: { src: shopwiseMobile, alt: 'Shopwise+ homepage on a phone, with price and cart buttons above the headphones' },
    },
    repository: 'e-commerce-website',
    demo: 'https://shopwise-plus.avanidpoojary.tech',
    note: 'The live shop is a demonstration: nothing is charged or shipped. Google sign-in, online payments and OpenAI answers are implemented in the code and switched off there.',
  },
  {
    slug: 'bike-sharing-demand',
    title: 'Bike Sharing Demand Prediction',
    category: 'Machine learning application',
    status: 'Complete',
    summary:
      'A regression model that estimates daily bike rentals from weather and season, served through an API with its own analytics and model report.',
    problem:
      'A bike-sharing operator has to plan how many bikes to make available before knowing what the weather and season will do to demand.',
    solution:
      'A linear regression model trained in a notebook, then put behind a FastAPI service. A React interface takes the conditions for a day, returns the expected rentals, and shows how the model reached its coefficients.',
    features: [
      'Demand estimate from temperature, humidity, wind, season and weather',
      'Dataset analytics by season, month and weather',
      'Model report with coefficients and variance inflation factors',
      'Prediction history kept in the browser',
      'Docker setup for the interface and the API',
    ],
    challenges: [
      {
        title: 'Serving the same scaling the model was trained with',
        detail:
          'The saved scaler was fitted on six columns, including the target. The API rebuilds that layout for each request and reverses it to turn the output back into a number of bikes.',
      },
      {
        title: 'Keeping the model explainable',
        detail:
          'Seven features were kept, and the report publishes their coefficients and variance inflation factors. The trained model has an R² of 0.813 on 510 training records.',
      },
    ],
    architecture: [
      { name: 'Notebook', detail: 'Exploration, feature selection and training' },
      { name: 'Saved model and scaler', detail: 'Loaded once when the API starts' },
      { name: 'FastAPI service', detail: 'Validated input, predictions, analytics and model report' },
      { name: 'React interface', detail: 'Form, charts and local history' },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Statsmodels', 'FastAPI', 'React', 'Docker', 'GitHub Actions'],
    featured: true,
    screenshots: {
      desktop: { src: bikeDesktop, alt: 'Bike Demand Predictor on a desktop, with the conditions form beside an estimated number of rentals' },
      tablet: { src: bikeTablet, alt: 'Bike Demand Predictor on a tablet, with the conditions form and the estimate side by side' },
      mobile: { src: bikeMobile, alt: 'Bike Demand Predictor on a phone, showing the estimated number of rentals' },
    },
    repository: 'Bike_Sharing_-Demand-Prediction-',
    demo: 'https://bikedemandpredictor.avanidpoojary.tech',
  },
  {
    slug: 'wealthwise',
    title: 'WealthWise',
    category: 'AI finance manager',
    status: 'Complete',
    summary:
      'A personal finance platform that reads receipts with Google Gemini, tracks spending across accounts, and reports on it.',
    problem:
      'Tracking personal spending fails at data entry: typing in every receipt is the step people give up on.',
    solution:
      'A photographed receipt is read by Gemini, which fills in the transaction. Accounts, budgets and charts are then kept per signed-in user.',
    features: [
      'Receipt scanning with Google Gemini',
      'Income and expense tracking across several accounts',
      'Monthly budgets with alerts',
      'Recurring transactions',
      'Spending analytics and monthly reports',
      'Sign-in with Clerk',
    ],
    challenges: [
      {
        title: 'Keeping each person’s data separate',
        detail: 'Clerk identifies the user, and financial records in PostgreSQL belong to that user.',
      },
      {
        title: 'Work that happens without a visitor',
        detail: 'Recurring transactions, budget alerts and monthly reports run as Inngest background jobs.',
      },
    ],
    architecture: [
      { name: 'Next.js application', detail: 'Pages and server actions' },
      { name: 'Clerk', detail: 'Sign-in and sessions' },
      { name: 'Google Gemini', detail: 'Reads receipts into transactions' },
      { name: 'Supabase PostgreSQL', detail: 'Accounts, budgets and transactions' },
    ],
    stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Prisma', 'Google Gemini API', 'Clerk', 'Inngest'],
    featured: false,
    repository: 'WealthWise',
    upstream: { author: 'Devesh Tiwari', repository: 'deveshyaara/WealthWise' },
    contribution:
      'My work on WealthWise covered receipt processing with Google Gemini, expense tracking and financial analytics, sign-in with Clerk, and the relational data layer on Supabase and PostgreSQL.',
  },
  {
    slug: 'guruos',
    title: 'GuruOS',
    category: 'AI-native operating system',
    status: 'In progress',
    summary:
      'A modular Arch Linux distribution with a local language model built in, so that files can be found by meaning without leaving the machine.',
    problem:
      'Assistants usually sit outside the operating system: they cannot see a person’s files, or need them uploaded first.',
    solution:
      'A design in which a local LLM daemon and a retrieval-based Context Memory Manager are system services. Files are indexed by meaning, and both the index and the model stay on the device.',
    features: [
      'Local LLM daemon',
      'RAG-based Context Memory Manager',
      'Semantic file indexing and contextual retrieval',
      'Privacy-preserving processing on the device',
      'eBPF-based resource governor, in design',
    ],
    challenges: [
      {
        title: 'Sharing a machine with a language model',
        detail:
          'A local model competes with everything else for memory and processor time. An eBPF-based governor is being designed to allocate CPU and RAM dynamically.',
      },
      {
        title: 'Useful context without the cloud',
        detail: 'Indexing, retrieval and inference are all planned to run locally, which limits model size and index cost.',
      },
    ],
    architecture: [
      { name: 'Arch Linux base', detail: 'Modular distribution' },
      { name: 'Semantic index', detail: 'Files embedded in a vector database' },
      { name: 'Context Memory Manager', detail: 'Retrieves what is relevant to a request' },
      { name: 'Local LLM daemon', detail: 'Runs models through Ollama and Llama.cpp' },
    ],
    stack: ['Arch Linux', 'Python', 'C++', 'Ollama', 'Llama.cpp', 'eBPF', 'Vector Database'],
    featured: false,
    note: 'An academic project. The architecture above describes the design, not a finished release.',
  },
  {
    slug: 'human-action-detection',
    title: 'Human Action Detection',
    category: 'Machine learning study',
    status: 'Complete',
    summary:
      'Recognises twelve physical activities, from climbing stairs to cycling, in readings from sensors worn on the ankle and wrist.',
    problem:
      'Raw accelerometer and gyroscope readings do not say what a person is doing. The task is to recover the activity from the signal alone.',
    solution:
      'A notebook that explores and balances the MHEALTH sensor data, then trains and compares Logistic Regression and K-Nearest Neighbors, with a grid search over both.',
    features: [
      'Readings from two body positions and two sensor types, on three axes',
      'Exploratory plots for each activity',
      'Robust scaling to handle sensor outliers',
      'Comparison on accuracy, precision, recall and F1-score',
      'Five-fold grid search for hyperparameters',
    ],
    challenges: [
      {
        title: 'A dataset dominated by “nothing happening”',
        detail:
          'Most of the 1.2 million readings carry no activity. That class was sampled down to 40,000 so it would not drown out the twelve that matter.',
      },
      {
        title: 'Choosing between a linear and a distance-based model',
        detail:
          'On a random 25% test split, K-Nearest Neighbors reached 93.9% accuracy, against 55.2% for Logistic Regression.',
      },
    ],
    architecture: [
      { name: 'MHEALTH readings', detail: 'Ankle and wrist, accelerometer and gyroscope' },
      { name: 'Balance and explore', detail: 'Down-sampling and plots per activity' },
      { name: 'Split and scale', detail: '75% training, 25% testing, robust scaler' },
      { name: 'Train and compare', detail: 'Logistic Regression and K-Nearest Neighbors' },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Jupyter'],
    featured: false,
    figure: {
      src: knnMatrix,
      alt: 'Confusion matrix for K-Nearest Neighbors across thirteen classes. Most readings fall on the diagonal; raising the arms is confused with other activities most often.',
      caption: 'Confusion matrix from the notebook, for K-Nearest Neighbors with five neighbours.',
    },
    repository: 'HumanActionDetection',
  },
  {
    slug: 'developer-portfolio',
    title: 'Developer Portfolio',
    category: 'Frontend project',
    status: 'Live',
    summary: 'This site: an editorial portfolio with accessible interactive diagrams and very little JavaScript.',
    problem:
      'A resume lists technologies. It cannot show how a project was reasoned about, or how carefully an interface was made.',
    solution:
      'Statically rendered pages built from typed content files. One file describes each project, and the homepage, case studies, structured data and sitemap are all produced from it.',
    features: [
      'Case study for every project',
      'Screenshot previews for desktop, tablet and phone',
      'Skills matrix and capability diagram that work with mouse, touch and keyboard',
      'Live Bengaluru time and weather',
      'Public GitHub activity with a fallback when the API is unavailable',
    ],
    challenges: [
      {
        title: 'Motion without an animation library',
        detail:
          'The orbits and the process timeline are CSS. They pause on request and stay still for people who prefer reduced motion.',
      },
      {
        title: 'Outside services that may fail',
        detail:
          'Weather disappears rather than going stale, repository data falls back to a dated copy, and the contact form never reports a message as sent unless it was.',
      },
    ],
    architecture: [
      { name: 'Typed content', detail: 'Profile, projects, experience and skills' },
      { name: 'Server components', detail: 'Rendered ahead of time by Next.js' },
      { name: 'Small client islands', detail: 'Previews, diagrams, clock and form' },
      { name: 'Vercel', detail: 'Deployed from the repository' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    featured: true,
    screenshots: {
      desktop: { src: portfolioDesktop, alt: 'This portfolio’s homepage on a desktop' },
      tablet: { src: portfolioTablet, alt: 'This portfolio’s homepage on a tablet' },
      mobile: { src: portfolioMobile, alt: 'This portfolio’s homepage on a phone' },
    },
    repository: 'portfolio',
    demo: 'https://avanidpoojary.tech',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Links for a list of slugs, in the small shape client components need. */
export function getProjectLinks(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const project = getProject(slug);
    return project ? [{ href: `/work/${slug}`, title: project.title }] : [];
  });
}
