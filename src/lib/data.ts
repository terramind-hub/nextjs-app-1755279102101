import { PRD } from '@/types/prd';

// Sample PRDs for demo purposes
export const prds: PRD[] = [
  {
    id: 'prd-1',
    title: 'CodeCraft - Visual Programming IDE',
    description: 'A modern, cloud-based integrated development environment designed for both beginners and professional developers. Features visual programming tools, real-time collaboration, and AI-powered code assistance.',
    targetUsers: [
      'Beginner programmers and students',
      'Professional software developers',
      'Coding bootcamp instructors',
      'Remote development teams',
      'Open source contributors'
    ],
    platforms: ['Web', 'Desktop (Electron)', 'Mobile (PWA)'],
    coreFeatures: [
      'Visual drag-and-drop programming interface',
      'Multi-language syntax highlighting and IntelliSense',
      'Real-time collaborative editing',
      'Integrated version control (Git)',
      'AI-powered code completion and suggestions',
      'Built-in terminal and debugging tools',
      'Project templates and scaffolding',
      'Live preview for web development',
      'Code sharing and community features',
      'Offline mode support'
    ],
    techStack: [
      'Frontend: React, TypeScript, Monaco Editor',
      'Backend: Node.js, Express, Socket.io',
      'Database: PostgreSQL, Redis',
      'Cloud: AWS, Docker, Kubernetes',
      'AI/ML: OpenAI GPT-4, GitHub Copilot API',
      'Real-time: WebRTC, WebSockets'
    ],
    timeline: '18 months - MVP in 6 months, Beta in 12 months, Full release in 18 months',
    monetization: 'Freemium model - Free tier with basic features, Pro subscription ($9.99/month) for advanced features, Team plans ($19.99/user/month) for collaboration tools',
    competitors: [
      'Visual Studio Code',
      'Replit',
      'CodeSandbox',
      'Gitpod',
      'GitHub Codespaces'
    ]
  },
  {
    id: 'prd-2',
    title: 'DevFlow - Project Management for Developers',
    description: 'A specialized project management platform tailored for software development teams. Integrates with popular development tools and provides insights into code quality, team productivity, and project health.',
    targetUsers: [
      'Software development teams',
      'Engineering managers',
      'DevOps engineers',
      'Product managers in tech companies',
      'Freelance developers'
    ],
    platforms: ['Web', 'Mobile (iOS/Android)', 'Desktop'],
    coreFeatures: [
      'Agile project management (Scrum/Kanban)',
      'Git repository integration',
      'Code review workflow management',
      'Automated testing pipeline tracking',
      'Team performance analytics',
      'Sprint planning and retrospectives',
      'Bug tracking and issue management',
      'Time tracking and reporting',
      'Integration with CI/CD tools',
      'Custom workflow automation'
    ],
    techStack: [
      'Frontend: Next.js, TypeScript, Tailwind CSS',
      'Backend: Python, FastAPI, Celery',
      'Database: PostgreSQL, InfluxDB',
      'Cache: Redis',
      'Infrastructure: AWS, Terraform',
      'Monitoring: Prometheus, Grafana'
    ],
    timeline: '12 months - Alpha in 4 months, Beta in 8 months, GA in 12 months',
    monetization: 'Subscription-based - Starter ($15/user/month), Professional ($25/user/month), Enterprise (custom pricing)',
    competitors: [
      'Jira',
      'Linear',
      'Asana',
      'Monday.com',
      'Azure DevOps'
    ]
  },
  {
    id: 'prd-3',
    title: 'CodeMentor AI - Intelligent Learning Platform',
    description: 'An AI-powered coding education platform that provides personalized learning paths, interactive coding challenges, and real-time mentorship for aspiring developers.',
    targetUsers: [
      'Coding beginners and career changers',
      'Computer science students',
      'Self-taught programmers',
      'Bootcamp graduates',
      'Professionals upskilling in tech'
    ],
    platforms: ['Web', 'Mobile App', 'Browser Extension'],
    coreFeatures: [
      'Personalized learning curriculum',
      'Interactive coding exercises',
      'AI-powered code review and feedback',
      'Live coding sessions with mentors',
      'Progress tracking and skill assessment',
      'Peer-to-peer learning community',
      'Project-based learning modules',
      'Interview preparation tools',
      'Certification programs',
      'Career guidance and job matching'
    ],
    techStack: [
      'Frontend: React Native, React, TypeScript',
      'Backend: Node.js, GraphQL, Apollo',
      'Database: MongoDB, Neo4j',
      'AI/ML: TensorFlow, PyTorch, OpenAI API',
      'Video: WebRTC, Agora.io',
      'Cloud: Google Cloud Platform'
    ],
    timeline: '15 months - Prototype in 3 months, Alpha in 8 months, Beta in 12 months, Launch in 15 months',
    monetization: 'Freemium with premium subscriptions - Basic (Free), Premium ($29/month), Pro ($49/month), plus one-time course purchases',
    competitors: [
      'Codecademy',
      'freeCodeCamp',
      'Pluralsight',
      'Udemy',
      'LeetCode'
    ]
  }
];

// Categories for organizing PRDs
export const categories: string[] = [
  'Development Tools',
  'Project Management',
  'Education & Learning',
  'Collaboration',
  'DevOps',
  'Mobile Development',
  'Web Development',
  'AI & Machine Learning',
  'Data Analytics',
  'Security'
];

// Supported platforms
export const platforms: string[] = [
  'Web',
  'Mobile (iOS)',
  'Mobile (Android)',
  'Desktop (Windows)',
  'Desktop (macOS)',
  'Desktop (Linux)',
  'Browser Extension',
  'API/SDK',
  'CLI Tool',
  'PWA'
];

// Technology stacks
export const techStacks: string[] = [
  'React',
  'Next.js',
  'Vue.js',
  'Angular',
  'Node.js',
  'Python',
  'Java',
  'C#',
  'Go',
  'Rust',
  'TypeScript',
  'JavaScript',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'AWS',
  'Google Cloud',
  'Azure',
  'Docker',
  'Kubernetes'
];

// Alias exports to avoid import name conflicts
export { prds as seedPRDs };
export { categories as seedCategories };
export { platforms as seedPlatforms };
export { techStacks as seedTechStacks };