export const profile = {
  name: 'Abhay Singh',
  role: 'Full-stack and AI developer',
  location: 'Bangalore, India',
  email: 'abhayyy0103@gmail.com',
  resume: 'https://drive.google.com/file/d/1RDjDp8nNChenlZG1DfF1HOM3P-f3sH_X/view?usp=drive_link',
  github: 'https://github.com/Abhay-0103',
  gitlab: 'https://gitlab.com/Abhay-0103',
  linkedin: 'https://www.linkedin.com/in/abhay-singh-16a492329/',
  formspree: 'https://formspree.io/f/xovloyjr',
};

export const socials = [
  { label: 'GitHub', href: profile.github },
  { label: 'GitLab', href: profile.gitlab },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Abhayyy_0103/' },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/Abhay_0103' },
  { label: 'X', href: 'https://x.com/abhayyy_0103' },
];

export const stats = [
  { value: 500, suffix: '+', label: 'DSA problems solved' },
  { value: 104, suffix: '', label: 'Public GitHub repositories' },
  { value: 3, suffix: '+', label: 'Years building and learning' },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  image?: string;
  flow?: string[];
  stack: string[];
  repo: string;
  live?: string;
  overview: string;
  features: string[];
};

const repo = (name: string) => `${profile.github}/${name}`;

export const projects: Project[] = [
  {
    slug: 'luffy-cli', title: 'Luffy CLI', category: 'AI developer tool', image: '/images/project-5.webp',
    summary: 'An AI assistant for the terminal with GitHub sign-in, chat, tool use and an agent mode.',
    stack: ['TypeScript', 'Node.js', 'Next.js', 'Gemini', 'Prisma', 'Better Auth'], repo: repo('AI-Powered-CLI'),
    overview: 'A command-line AI tool with a One Piece theme. You sign in from the terminal, then pick how you want the assistant to work.',
    features: ['GitHub OAuth device-flow login', 'Chat mode for conversations', 'Tool mode with Google Search, code execution and URL context', 'Agent mode that generates project files from a description'],
  },
  {
    slug: 'quick-ai', title: 'Quick-AI', category: 'AI SaaS platform', image: '/images/project-1.webp',
    summary: 'Writing, image generation and editing, and resume review in one product with paid plans.',
    stack: ['React', 'Express', 'Neon Postgres', 'Clerk', 'Gemini', 'Cloudinary'], repo: repo('Quick-AI'), live: 'https://quick-ai-tawny.vercel.app/',
    overview: 'A web app that puts several AI tools in one place, with free and premium tiers.',
    features: ['Article and blog title generation', 'Image generation from text', 'Background and object removal', 'Resume review from an uploaded PDF', 'Community gallery with publishing and likes'],
  },
  {
    slug: 'voice-assistant', title: 'Multilingual voice assistant', category: 'Voice AI',
    flow: ['Your voice', 'Speech to text', 'Language detection', 'Gemini 2.5 Flash', 'Spoken reply'],
    summary: 'A real-time assistant that understands and speaks English, Hindi and Kannada.',
    stack: ['Python', 'LiveKit', 'Sarvam AI', 'Deepgram', 'Silero VAD'], repo: repo('multilingual-voicebot'),
    overview: 'It listens through the microphone, detects the language on its own and replies out loud in the same language.',
    features: ['Automatic language detection', 'Real-time streaming with voice activity detection', 'Conversation memory', 'Conversation logging', 'Scope limits on pricing, legal and contract topics'],
  },
  {
    slug: 'job-portal', title: 'Job Portal', category: 'Full-stack web app', image: '/images/project-3.webp',
    summary: 'A job board where seekers apply and track status, and employers review applicants.',
    stack: ['React', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT'], repo: repo('Job-Portal-Project'), live: 'https://job-portal-project-pi.vercel.app',
    overview: 'A MERN job board built as a college project, with separate experiences for job seekers and employers.',
    features: ['Search, filter, save and apply with a resume', 'Application status tracking', 'Employers post, edit, open and close roles', 'Applicant review and analytics dashboard', 'Role-based access with JWT'],
  },
  {
    slug: 'resumind', title: 'Resumind', category: 'AI web app', image: '/images/project-2.webp',
    summary: 'Upload a resume and get an AI score, ATS checks and written feedback.',
    stack: ['React', 'TypeScript', 'React Router', 'Vite', 'Docker'], repo: repo('AI-Resume-Analyzer'), live: 'https://ai-resume-analyzer-ebon.vercel.app',
    overview: 'A resume analyzer for PDF uploads that turns feedback into scores you can act on.',
    features: ['PDF resume upload', 'ATS compatibility checks', 'Score gauges and badges', 'Written summaries', 'Containerised with Docker'],
  },
  {
    slug: 'summarizer-extension', title: 'Summarizer extension', category: 'Chrome extension', image: '/images/project-4.webp',
    summary: 'Summarizes the article you are reading in one click with the Gemini API.',
    stack: ['JavaScript', 'Manifest V3', 'Gemini API'], repo: repo('Summarizer-Extension'),
    overview: 'A browser extension that turns a long page into a short summary without leaving it.',
    features: ['One-click summary of the current page', 'Choice of summary style', 'Copy the result', 'Manifest V3'],
  },
  {
    slug: 'acquisitions-api', title: 'Acquisitions API', category: 'Backend and DevOps',
    flow: ['Zod validation', 'Express API', 'Drizzle and Neon', 'Docker image', 'GitHub Actions'],
    summary: 'A production-style backend with validation, tests, containers and CI/CD.',
    stack: ['Express', 'Drizzle ORM', 'Docker', 'Jest', 'Arcjet'], repo: repo('Acquisitions'),
    overview: 'An API project focused on the parts that make a backend ready to run: validation, security, logging, tests and delivery.',
    features: ['Request validation with Zod', 'JWT authentication support', 'Winston logging and Jest tests', 'Arcjet protection', 'Docker and GitHub Actions pipelines'],
  },
];

export const experience = [
  {
    org: 'SuprMentr', role: 'Full stack web development internship', when: 'February to April 2026', repo: repo('SuprMentr-Internship'),
    text: 'A dated log of 25 assignments and nine practice tasks, moving from front-end basics through React to Express APIs and MVC.',
  },
  {
    org: 'CodTech', role: 'Java programming internship', when: '2025', repo: repo('CODTECH-INTERN'),
    text: 'Three Java programs, ending with a chat server that handles many clients at once.',
  },
  {
    org: 'Cognifyz', role: 'Web development internship', when: '2025', repo: repo('COGNIFYZ-INTERN'),
    text: 'Six front-end tasks across three levels, in HTML, CSS and JavaScript.',
  },
];

const file = (name: string, path: string) => `${repo(name)}/tree/HEAD/${path}`;

// Folder names in the SuprMentr repository, one per dated submission.
export const workLog = [
  'Assignment-1_7th-Feb-2026', 'Assignment-2_9th-Feb-2026', 'Assignment-3_12th-Feb-2026', 'Assignment-4_17th-Feb-2026', 'Assignment-5_21st-Feb-2026',
  'Assignment-6_24th-Feb-2026', 'Self-Assignment_26th-Feb-2026', 'Assignment-7_28th-Feb-2026', 'Assignment-8_2nd-March-2026', 'Assignment-9_5th-March-2026',
  'Assignment-10_7th-March-2026', 'Assignment-11_9th-March-2026', 'Assignment-12_10th-March-2026', 'Assignment-13_11th-March-2026', 'Assignment-14_12th-March-2026',
  'Assignment-15_19th-March-2026', 'Assignment-16_21st-March-2026', 'Assignment-17_23rd-March-2026', 'Assignment-18_26th-March-2026', 'Assignment-19_27th-March-2026',
  'Assignment-20_28th-March-2026', 'Assignment-21_30th-March-2026', 'Assignment-22_3rd-April-2026', 'Assignment-23_6th-April-2026', 'Assignment-24_8th-April-2026',
  'Assignment-25_11th-April-2026',
].map((folder) => {
  const [name, date] = folder.split('_');
  const [day, month] = date.split('-');
  return { name: name.startsWith('Self') ? 'Self-assignment' : name.replace('-', ' '), day: parseInt(day, 10), month: month.slice(0, 3), href: file('SuprMentr-Internship', folder) };
});

export const practiceTasks = [
  ['Form validation', 'Task-1_Form-Validation'], ['To-do list', 'Task-2_To-Do-List'], ['Registration form', 'Task-3_Registration-Form-Validation'],
  ['Post search', 'Task-4_PostCard-SearchBar'], ['Blog app', 'Task-5_Blog-App'], ['Mini e-commerce', 'Task-6_Mini-E-Commerce'],
  ['Student API', 'Task-7_Student-API-Express'], ['Product API', 'Task-8_Product-API-Express'], ['Product management with MVC', 'Task-9_Product-Management-MVC'],
].map(([label, folder]) => ({ label, href: file('SuprMentr-Internship', folder) }));

export const javaWork = [
  { title: 'Multithreaded chat server', text: 'A socket server that runs one thread per client and broadcasts messages, joins and exits.', href: file('CODTECH-INTERN', 'src/Task_3') },
  { title: 'Weather data client', text: 'Calls a REST weather API over HTTP, parses the JSON with Gson and prints a readable report.', href: file('CODTECH-INTERN', 'src/Task_2') },
  { title: 'File handling utility', text: 'A console menu to write, read, modify, append to and clear a text file.', href: file('CODTECH-INTERN', 'src/Task_1') },
];

export const webLevels = [
  { title: 'Level 1', text: 'A web page with a form, and a calculator.', href: file('COGNIFYZ-INTERN', 'Level-1') },
  { title: 'Level 2', text: 'A responsive card layout with Bulma, and a responsive portfolio page.', href: file('COGNIFYZ-INTERN', 'Level-2') },
  { title: 'Level 3', text: 'A photo slider and a landing page.', href: file('COGNIFYZ-INTERN', 'Level-3') },
];

export const education = [
  { when: '2022 to 2026', title: 'B.E. in Computer Science and Engineering', place: 'Bangalore Technological Institute, VTU', score: 'CGPA 7.5', logo: '/images/BTI.jpg' },
  { when: '2020 to 2022', title: 'Pre-University, PCMC stream', place: 'The National College', score: '55%', logo: '/images/NCJ.jpg' },
  { when: '2019 to 2020', title: 'High school, CBSE', place: 'Diana Memorial English Convent', score: '63.36%', logo: '/images/DMEC.webp' },
];

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'shadcn/ui', 'Vite'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Prisma', 'JWT', 'Clerk', 'Better Auth'] },
  { group: 'AI and ML', items: ['Gemini', 'Generative AI', 'RAG', 'LangChain', 'PyTorch', 'scikit-learn', 'NLP'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Neon', 'Cloudinary'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'Vercel'] },
  { group: 'Languages and learning', items: ['Java', 'Python', 'System design', 'AWS', 'CI/CD'] },
];

export const services = [
  { title: 'Full-stack products', text: 'MERN and PERN apps, from database design to deployment.' },
  { title: 'AI features', text: 'Gemini integrations, agents, retrieval and voice interfaces.' },
  { title: 'Backends and APIs', text: 'Validation, authentication, tests, Docker and CI pipelines.' },
];
