import type {
  Module,
  Project,
  PortfolioItem,
  Service,
  EngagementModel,
  ClientStat,
  Testimonial,
} from './types';

export const MODULES: Module[] = [
  {
    id: 'module-1',
    title: 'Module 1 — Foundations',
    countLabel: '15 Days',
    description:
      'Master core mental models of React. Cover JSX, components, props, state, events, effects, and context basics.',
    lessons: [
      {
        id: 'day-1',
        title: 'Day 1 — React 18 setup & Mental Model',
        subtitle: 'Vite setup, component tree, and StrictMode behavior.',
        tags: ['setup', 'vite', 'react18'],
        duration: '1 Day',
        objectives: [
          'Initialize a React 18 app with Vite',
          'Explain component -> props -> state -> render cycle',
          'Understand StrictMode double-invocation in dev',
        ],
        exercise: {
          description: 'Initialize with Vite and observe console logs in StrictMode.',
          code: {
            title: 'Vite Setup',
            content:
              'npm create vite@latest react18-foundations -- --template react\ncd react18-foundations\nnpm install\nnpm run dev',
            key: 'vite-setup',
          },
        },
        deliverable: 'chore: bootstrap React 18 project + baseline App',
      },
      {
        id: 'day-2',
        title: 'Day 2 — JSX, expressions, lists, keys',
        subtitle: 'Render data from arrays; avoid key pitfalls; map patterns.',
        tags: ['jsx', 'lists', 'keys'],
        duration: '1 Day',
        exercise: {
          description: 'Build a FruitList component with a data array of objects.',
          code: {
            title: 'FruitList.jsx',
            content:
              'export default function FruitList(){\n  const fruits = [\n    { id: \"a1\", name: \"Apple\", color: \"crimson\", seasonal: false },\n    { id: \"b2\", name: \"Mango\", color: \"goldenrod\", seasonal: true }\n  ];\n  return (\n    <ul>\n      {fruits.map(f => (\n        <li key={f.id} style={{color: f.color}}>{f.name}</li>\n      ))}\n    </ul>\n  );\n}',
            key: 'fruit-list',
          },
        },
      },
      {
        id: 'day-4',
        title: 'Day 4 — State with useState + events',
        subtitle: 'Update state safely; event handlers; derive UI from state.',
        tags: ['useState', 'events'],
        duration: '1 Day',
        exercise: {
          description: 'Implement counter with increment/decrement/reset.',
          code: {
            title: 'Counter.jsx',
            content:
              'const [count, setCount] = useState(0);\nconst inc = () => setCount(c => c + 1);\nreturn <button onClick={inc}>{count}</button>;',
            key: 'counter',
          },
        },
      },
    ],
  },
  {
    id: 'module-2',
    title: 'Module 2 — Intermediate',
    countLabel: '20 Days',
    description:
      'Learn about useReducer, hooks, performance, and routing. Build a simple Blog app.',
    lessons: [
      {
        id: 'day-16',
        title: 'Day 16 — useReducer patterns',
        subtitle: 'Actions, payloads, pure reducers; testing reducers directly.',
        tags: ['useReducer', 'state'],
        duration: '1 Day',
        exercise: {
          description: 'Write a reducer for a todo list and test it in isolation.',
        },
      },
      {
        id: 'day-17',
        title: 'Day 17 — useMemo / useCallback',
        subtitle: 'Stabilize props; memoize derived data; avoid premature optimization.',
        tags: ['performance', 'memo'],
        duration: '1 Day',
        exercise: {
          description: 'Optimize a large list filtering operation using useMemo.',
        },
      },
    ],
  },
  {
    id: 'module-3',
    title: 'Module 3 — Advanced',
    countLabel: '25 Days',
    description: 'Learn about Redux, performance, and testing. Build a Dashboard with roles.',
    lessons: [
      {
        id: 'day-36',
        title: 'Days 36–39 — State at Scale',
        subtitle: 'Redux Toolkit slices; Zustand stores; selectors.',
        tags: ['Redux', 'Zustand', 'Architecture'],
        duration: '4 Days',
        exercise: {
          description: 'Refactor the Blog app to use Redux Toolkit for state management.',
          code: {
            title: 'postsSlice.js',
            content:
              'const postsSlice = createSlice({\n  name: \"posts\",\n  initialState: [],\n  reducers: { add: (state, action) => { state.push(action.payload); } }\n});',
            key: 'rtk-slice',
          },
        },
      },
    ],
  },
  {
    id: 'module-4',
    title: 'Module 4 — Expert',
    countLabel: '20 Days',
    description: 'Learn about security, Docker, and CI/CD. Build a full business app.',
    lessons: [
      {
        id: 'day-60',
        title: 'Days 60–63 — Deployment + Docker',
        subtitle: 'Build artifacts, env vars, Docker multi-stage build.',
        tags: ['Docker', 'Deploy'],
        duration: '4 Days',
        exercise: {
          description: 'Create a multi-stage Docker build for a React application.',
          code: {
            title: 'Dockerfile',
            content:
              'FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html',
            key: 'dockerfile',
          },
        },
      },
    ],
  },
  {
    id: 'project-specs',
    title: 'Project Specifications',
    countLabel: '4 Specs',
    description: 'Real project plans for your portfolio. From simple to complex.',
    lessons: [
      {
        id: 'spec-1',
        title: 'Project 1 — Counter & Todo (Beginner)',
        subtitle: 'Focus on state and storage.',
        tags: ['Spec', 'Beginner'],
        duration: '5 Days',
        criteria: ['No state mutation', 'Data saved in localStorage', 'Has basic tests'],
      },
      {
        id: 'spec-4',
        title: 'Project 4 — Full SaaS Capstone (Expert)',
        subtitle: 'A complete business app with login and roles.',
        tags: ['Spec', 'Expert'],
        duration: '15 Days',
        criteria: ['Role-based access control', 'CI/CD pipeline included', 'Optimized for speed'],
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'school-management',
    title: 'School Management System',
    category: 'Education Technology',
    image: 'https://github.com/PaulDeveloper73/school-app/raw/main/assets/dashboard-preview.png',
    liveUrl: 'https://pauldeveloper73.github.io/school-app/',
    description:
      'A school management application designed to support digital school operations, organize information, and streamline administrative and academic workflows.',
    tech: ['School Administration', 'Business Automation'],
  },
  {
    id: 'pharmapro',
    title: 'PharmaPro — Pharmacy Management System',
    category: 'Healthcare Technology',
    image:
      'https://github.com/PaulDeveloper73/pharmacy-app/raw/main/assets/PharmaPro%20Pharmacy%20Dashboard.png',
    liveUrl: 'https://pauldeveloper73.github.io/pharmacy-app/',
    description:
      'A pharmacy management application designed to support pharmacy operations through product and inventory management, point-of-sale workflows, sales operations, and business visibility.',
    tech: ['Pharmacy Management', 'POS & Inventory'],
  },
  {
    id: 'vetprocare',
    title: 'VetProCare — Veterinary Management System',
    category: 'Veterinary Technology',
    image:
      'https://github.com/PaulDeveloper73/vetprocare-website/raw/main/assets/VetProCare%20Veterinary%20Dashboard.png',
    liveUrl: 'https://pauldeveloper73.github.io/vet-app/',
    description:
      'A veterinary clinic management application designed to organize animal-care records, clinic workflows, inventory, sales, and day-to-day operational activities.',
    tech: ['Clinic Management', 'Business Operations'],
  },
  {
    id: 'salary-calculator',
    title: 'Salary Calculator',
    category: 'Financial Technology',
    image: 'https://github.com/PaulDeveloper73/salary-calculator/raw/main/assets/dashboard.jpg',
    liveUrl: 'https://pauldeveloper73.github.io/salary-calculator/',
    description:
      'A salary calculation application that demonstrates automated financial calculations and salary breakdown workflows.',
    tech: ['Payroll Tools', 'Business Utilities'],
  },
];

export const EDUCATION = [
  {
    year: '2015 – 2018',
    institution: 'Kyambogo University',
    qualification: 'Bachelors of Information Technology',
    details:
      'I studied how to build websites and computer networks. I focused on making systems safe and fast.',
  },
  {
    year: '2013 – 2014',
    institution: 'Iganga High School',
    qualification: 'High School Certificate',
    details: 'I finished high school with a focus on math and computer studies.',
  },
  {
    year: '2007 – 2011',
    institution: 'Green Fields High School',
    qualification: 'School Certificate',
    details: 'I learned the basics of science and drawing plans.',
  },
  {
    year: '2000 – 2006',
    institution: 'Bugabwe Primary School',
    qualification: 'Primary School Certificate',
    details: 'I started my school path and worked hard from the beginning.',
  },
];

export const TECH_STACK = [
  {
    title: 'Frontend Mastery',
    icon: 'Globe',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'TypeScript'],
  },
  {
    title: 'Backend Systems',
    icon: 'Cpu',
    skills: ['Node.js', 'PHP', 'Laravel', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Data & SQL',
    icon: 'Database',
    skills: ['SQL / MySQLi', 'PostgreSQL', 'MongoDB', 'Prisma', 'Mongoose'],
  },
  {
    title: 'Ecosystem',
    icon: 'Layers',
    skills: ['Git / GitHub', 'Composer', 'Artisan', 'PHPMyAdmin', 'npm / yarn'],
  },
  {
    title: 'CMS & Future',
    icon: 'Zap',
    skills: ['WordPress CMS', 'AI APIs', 'Machine Learning', 'Docker', 'CI/CD'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'TechFlow SaaS',
    text: 'Paul built our app very fast. It is safe and works better than anything else.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: 't2',
    name: 'David Omondi',
    role: 'Product Lead',
    company: 'GlobalLogistics',
    text: 'His great work on our tracking system saved us lots of money. He is an expert.',
    avatar: 'https://i.pravatar.cc/150?u=david',
  },
  {
    id: 't3',
    name: 'Linda Chen',
    role: 'Founder',
    company: 'EcoStore',
    text: 'Our sales went up by 40% after Paul fixed our shop. His work is top quality.',
    avatar: 'https://i.pravatar.cc/150?u=linda',
  },
  {
    id: 't4',
    name: 'Robert Kato',
    role: 'Operations Director',
    company: 'SwiftDeliver',
    text: 'The logistics dashboard Paul developed transformed our fleet management. Efficiency peaked instantly.',
    avatar: 'https://i.pravatar.cc/150?u=robert',
  },
  {
    id: 't5',
    name: 'Emily Nabirye',
    role: 'CTO',
    company: 'SecureHealth',
    text: 'Security was our main concern. Paul delivered a HIPAA-compliant app that is both robust and user-friendly.',
    avatar: 'https://i.pravatar.cc/150?u=emily',
  },
  {
    id: 't6',
    name: 'Jonathan Wright',
    role: 'Marketing Head',
    company: 'BrandPulse',
    text: 'Our landing page conversion jumped 50% after Paul optimized our site speed and UX. Brilliant work.',
    avatar: 'https://i.pravatar.cc/150?u=jonathan',
  },
  {
    id: 't7',
    name: 'Grace Akello',
    role: 'Product Designer',
    company: 'CreativeEdge',
    text: 'Collaborating with Paul is seamless. He translates complex design visions into pixel-perfect reality every time.',
    avatar: 'https://i.pravatar.cc/150?u=grace',
  },
  {
    id: 't8',
    name: 'Marcus Thorne',
    role: 'Managing Partner',
    company: 'BlueChip Finance',
    text: 'The fintech portal he built is world-class. Stable, fast, and highly intuitive for our high-net-worth clients.',
    avatar: 'https://i.pravatar.cc/150?u=marcus',
  },
  {
    id: 't9',
    name: 'Sophia Mueller',
    role: 'E-commerce Manager',
    company: 'VogueStyles',
    text: 'Paul solved our checkout bottlenecks. Our abandoned cart rate dropped significantly. Highly recommended.',
    avatar: 'https://i.pravatar.cc/150?u=sophia',
  },
  {
    id: 't10',
    name: 'Ivan Semanda',
    role: 'Startup Founder',
    company: 'AgriTech Hub',
    text: 'Paul is more than a developer; he is a strategic partner. He understood our MVP needs perfectly.',
    avatar: 'https://i.pravatar.cc/150?u=ivan',
  },
];

export const CLIENT_STATS: ClientStat[] = [
  { id: 'st1', label: 'Apps Built', value: '50', suffix: '+' },
  { id: 'st2', label: 'Customer Growth', value: '45', suffix: '%' },
  { id: 'st3', label: 'Reliability', value: '99.9', suffix: '%' },
  { id: 'st4', label: 'Efficiency', value: '30', suffix: '%' },
];
