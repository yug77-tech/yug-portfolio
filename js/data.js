/**
 * Portfolio Data
 */

const PROJECTS = [
  {
    id: '01',
    title: 'SociaLoom',
    type: 'product concept',
    category: 'product',
    description: 'a mindful social platform for Indian youth. finite feed, so you can actually finish it.',
    tags: ['react native', 'expo', 'supabase'],
    features: [
      'finite chronological feed',
      'digital wellbeing + exam mode',
      'privacy-focused interactions'
    ]
  },
  {
    id: '02',
    title: 'AmiGrab',
    type: 'campus product',
    category: 'campus',
    description: 'one place to order from every canteen at Amity, for students and faculty.',
    tags: ['full-stack', 'vendor panel', 'analytics'],
    features: [
      'multiple canteens, one platform',
      'student + faculty ordering',
      'vendor management, admin analytics'
    ]
  },
  {
    id: '03',
    title: 'iLoveFiles',
    type: 'live project',
    category: 'live',
    description: 'upload, get a code, share. file sharing without the account-creation ceremony.',
    tags: ['next.js', 'javascript', 'vercel'],
    features: [
      'code-based sharing',
      'upload + download, free limits',
      'subscription possibilities'
    ]
  },
  {
    id: '04',
    title: 'LANDSETU',
    type: 'sih 2026',
    category: 'hackathon',
    description: 'GIS-based land acquisition analysis, built with a team for Smart India Hackathon 2026.',
    tags: ['java', 'python', 'sql', 'gis'],
    features: [
      'pre-acquisition land analysis',
      'workflow tracking',
      'risk + delay analysis'
    ]
  }
];

const SKILLS = [
  {
    number: '01',
    title: 'Backend development',
    description: 'APIs, data models and the boring-but-critical parts that make products actually work.',
    tools: ['java', 'spring boot', 'rest apis', 'mysql']
  },
  {
    number: '02',
    title: 'Product building',
    description: 'idea to live link. i like owning the whole thing, from first sketch to deployed demo.',
    tools: ['next.js', 'supabase', 'vercel']
  },
  {
    number: '03',
    title: 'Problem solving',
    description: 'DSA and fundamentals, because clean thinking beats clever code.',
    tools: ['dsa', 'c++', 'python']
  },
  {
    number: '04',
    title: 'Frontend + mobile',
    description: 'interfaces that feel considered, on the web and in your pocket.',
    tools: ['react', 'react native', 'expo']
  }
];

const JOURNEY = [
  {
    year: '2024',
    title: 'started BCA',
    description: 'exploring computer science, programming and software development at Amity.'
  },
  {
    year: '2024—25',
    title: 'foundations',
    description: 'java, python, fundamentals, DSA, databases and web development.'
  },
  {
    year: '2025—26',
    title: 'started shipping',
    description: 'iLoveFiles, AmiGrab and SociaLoom. first real users, first real bugs.'
  },
  {
    year: '2026',
    title: 'hackathons',
    description: 'LANDSETU for Smart India Hackathon 2026. participated, learned a lot.'
  },
  {
    year: 'now',
    title: 'still growing',
    description: 'strengthening backend, DSA and software engineering.'
  }
];

const TOOLS = [
  'Java',
  'Spring Boot',
  'Python',
  'C++',
  'JavaScript',
  'React',
  'React Native',
  'Next.js',
  'Node.js',
  'Express',
  'MySQL',
  'PostgreSQL',
  'Supabase',
  'Git',
  'Vercel',
  'Expo',
  'REST APIs',
  'DSA'
];

const PROCESS_STEPS = [
  'notice',
  'understand',
  'build',
  'ship',
  'repeat'
];

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PROJECTS,
    SKILLS,
    JOURNEY,
    TOOLS,
    PROCESS_STEPS
  };
}
