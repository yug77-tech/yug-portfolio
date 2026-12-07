/**
 * Portfolio Data
 * All content and configuration in one place
 */

// Technology stack for marquee
const TECH_STACK = [
  'Java',
  'Spring Boot',
  'Python',
  'React',
  'Node.js',
  'PostgreSQL',
  'REST APIs',
  'Next.js',
  'Supabase',
  'Git'
];

// SVG illustrations for projects
const PROJECT_SVGS = {
  socialoom: `
    <svg viewBox="0 0 220 300">
      <rect x="40" y="10" width="140" height="280" rx="26" fill="#111114"/>
      <rect x="50" y="28" width="120" height="244" rx="16" fill="#f3f2ee"/>
      <rect x="62" y="46" width="96" height="40" rx="8" fill="#cfc9ff"/>
      <rect x="62" y="96" width="96" height="40" rx="8" fill="#cfc9ff"/>
      <rect x="62" y="146" width="96" height="40" rx="8" fill="#cfc9ff"/>
      <path d="M62 212h96" stroke="#111114" stroke-dasharray="4 4"/>
      <text x="110" y="240" text-anchor="middle" font-size="12" 
            font-family="Instrument Sans" font-weight="600" fill="#111114">
        you are all caught up
      </text>
    </svg>
  `,
  
  amigrab: `
    <svg viewBox="0 0 260 280">
      <g fill="#111114">
        <rect x="20" y="20" width="200" height="70" rx="12"/>
        <rect x="40" y="105" width="200" height="70" rx="12" fill="#2b45ff"/>
        <rect x="20" y="190" width="200" height="70" rx="12"/>
      </g>
      <g fill="#f3f2ee" font-family="Instrument Sans" font-weight="600" font-size="15">
        <text x="38" y="52">Canteen 1</text>
        <text x="38" y="74" font-size="12">Order #204 ready</text>
        <text x="58" y="137">Canteen 2</text>
        <text x="58" y="159" font-size="12">Preparing</text>
        <text x="38" y="222">Canteen 3</text>
        <text x="38" y="244" font-size="12">Order placed</text>
      </g>
    </svg>
  `,
  
  ilovefiles: `
    <svg viewBox="0 0 240 280">
      <path d="M50 20h100l50 50v190H50z" fill="#111114"/>
      <path d="M150 20v50h50" fill="#2b45ff"/>
      <rect x="72" y="150" width="106" height="46" rx="10" fill="#f3f2ee"/>
      <text x="125" y="181" text-anchor="middle" font-family="Instrument Sans" 
            font-weight="600" font-size="24" letter-spacing="4" fill="#111114">
        4F7K2
      </text>
      <text x="125" y="120" text-anchor="middle" font-size="14" 
            fill="#f3f2ee" font-family="Instrument Sans">
        share code
      </text>
    </svg>
  `,
  
  landsetu: `
    <svg viewBox="0 0 280 280">
      <g stroke="#111114" stroke-opacity="0.25">
        <path d="M0 70h280M0 140h280M0 210h280M70 0v280M140 0v280M210 0v280"/>
      </g>
      <path d="M40 190l30-120 90-30 80 60-30 110-100 20z" 
            fill="#2b45ff" fill-opacity="0.35" stroke="#111114" stroke-width="3"/>
      <g fill="#111114">
        <circle cx="70" cy="70" r="6"/>
        <circle cx="160" cy="40" r="6"/>
        <circle cx="240" cy="100" r="6"/>
      </g>
      <circle class="pulse" cx="185" cy="170" r="10" fill="#ff3d6e"/>
      <circle cx="185" cy="170" r="7" fill="#ff3d6e"/>
    </svg>
  `
};

// Projects data
const PROJECTS = [
  {
    id: '01',
    title: 'SociaLoom',
    type: 'Product concept',
    color: '#cfc9ff',
    features: [
      'Finite chronological feed',
      'Digital wellbeing',
      'Exam mode',
      'Privacy-first'
    ],
    tech: 'React Native · Expo · Supabase',
    svg: PROJECT_SVGS.socialoom
  },
  {
    id: '02',
    title: 'AmiGrab',
    type: 'Campus product',
    color: '#ecf56a',
    features: [
      'Multiple canteens',
      'Student and faculty orders',
      'Vendor management',
      'Admin analytics'
    ],
    tech: 'Next.js · Node.js · PostgreSQL',
    svg: PROJECT_SVGS.amigrab
  },
  {
    id: '03',
    title: 'iLoveFiles',
    type: 'Live project',
    color: '#ffc9b3',
    features: [
      'Code-based sharing',
      'Upload and download',
      'Free storage tier',
      'Subscriptions planned'
    ],
    tech: 'Next.js · JavaScript · Vercel',
    svg: PROJECT_SVGS.ilovefiles
  },
  {
    id: '04',
    title: 'LANDSETU',
    type: 'Smart India Hackathon 2026',
    color: '#bfe8d4',
    features: [
      'Pre-acquisition analysis',
      'Workflow tracking',
      'GIS visualization',
      'Risk and delay analysis'
    ],
    tech: 'Java · Python · SQL · GIS',
    svg: PROJECT_SVGS.landsetu
  }
];

// Skills data
const SKILLS = [
  {
    category: 'Languages',
    tools: ['Java', 'Python', 'JavaScript', 'PHP', 'C', 'C++'],
    color: '#cfc9ff'
  },
  {
    category: 'Backend',
    tools: ['Spring Boot', 'Node.js', 'REST APIs'],
    color: '#ecf56a'
  },
  {
    category: 'Frontend',
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
    color: '#ffc9b3'
  },
  {
    category: 'Data and tools',
    tools: ['MySQL', 'PostgreSQL', 'Supabase', 'Git', 'Expo'],
    color: '#bfe8d4'
  }
];

// Timeline / Journey data
const JOURNEY = [
  {
    year: '2024',
    title: 'Started BCA',
    description: 'Began at Amity University Noida: programming, databases and how software fits together.'
  },
  {
    year: '2025',
    title: 'Shipped products',
    description: 'Built iLoveFiles, AmiGrab and SociaLoom, learning from real users and real constraints.'
  },
  {
    year: '2026',
    title: 'Java internship',
    description: 'Remote Java Developer Intern at PinnacleLabs, Jan to Feb 2026.'
  },
  {
    year: '2026',
    title: 'Smart India Hackathon',
    description: 'Team project LANDSETU: a GIS platform for land acquisition analysis.'
  },
  {
    year: 'Now',
    title: 'Going deeper on backend',
    description: 'System design, data structures and engineering practice.'
  }
];

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    TECH_STACK,
    PROJECT_SVGS,
    PROJECTS,
    SKILLS,
    JOURNEY
  };
}
