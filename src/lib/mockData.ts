export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnailUrl: string;
  category: 'Tech' | 'Science' | 'Business' | 'Design' | 'Lifestyle';
  date: string; // ISO format
  readTime: string;
  author: {
    name: string;
    avatarUrl: string;
    role: string;
  };
  likes: {
    heart: number;
    thumbsUp: number;
    insightful: number;
  };
}

// Generate simple SVG data URL helper for offline-safe premium thumbnails
const createSvgThumbnail = (text: string, bgColor: string) => {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
    <rect width="100%" height="100%" fill="${encodeURIComponent(bgColor)}"/>
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:%23ffffff;stop-opacity:0.1" />
        <stop offset="100%" style="stop-color:%23000000;stop-opacity:0.25" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(%23grad)"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="'Playfair Display', Georgia, serif" font-weight="bold" font-size="20">${encodeURIComponent(text)}</text>
  </svg>`;
};

const createSvgAvatar = (initials: string, bgColor: string) => {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="20" fill="${encodeURIComponent(bgColor)}"/>
    <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="'Outfit', sans-serif" font-weight="bold" font-size="14">${initials}</text>
  </svg>`;
};

export const initialArticles: Article[] = [
  {
    id: '1',
    title: 'The Future of Quantum Computing in Enterprise Applications',
    excerpt: 'Quantum bits are moving from experimental labs to commercial data centers, promising to revolutionize decryption and logistical modeling.',
    content: 'Quantum computing represents a fundamental shift in how we process information. Unlike classical computers, which use bits (0s and 1s), quantum computers use qubits, which can exist in multiple states simultaneously (superposition). This allows them to perform complex calculations at speeds unimaginable with classical hardware. Leading enterprises are already piloting quantum algorithms for supply chain optimization, risk analysis, and molecular discovery.',
    thumbnailUrl: createSvgThumbnail('Quantum Computing', '#1a365d'),
    category: 'Tech',
    date: '2026-08-04T12:00:00Z',
    readTime: '6 min read',
    author: {
      name: 'Dr. Evelyn Sterling',
      avatarUrl: createSvgAvatar('ES', '#3182ce'),
      role: 'Principal Research Scientist'
    },
    likes: { heart: 24, thumbsUp: 45, insightful: 18 }
  },
  {
    id: '2',
    title: 'How Fusion Energy Aims to Power the Next Decade',
    excerpt: 'Recent ignition milestones at testing facilities have ignited private investment in commercial tokamak and stellarator power plants.',
    content: 'Fusion energy, the process that powers the sun, has long been the holy grail of clean power. Unlike nuclear fission, which splits atoms and creates radioactive waste, fusion merges hydrogen isotopes to release energy, producing only helium as a byproduct. In the past year, magnetic confinement reactors have sustained high-temperature plasma for longer intervals, showing that commercial fusion might be achievable by the mid-2030s.',
    thumbnailUrl: createSvgThumbnail('Fusion Energy', '#2c7a7b'),
    category: 'Science',
    date: '2026-08-04T10:30:00Z',
    readTime: '8 min read',
    author: {
      name: 'Marcus Vance',
      avatarUrl: createSvgAvatar('MV', '#38b2ac'),
      role: 'CleanTech Analyst'
    },
    likes: { heart: 42, thumbsUp: 38, insightful: 29 }
  },
  {
    id: '3',
    title: 'The Shift Towards Decentralized Autonomous Organizations',
    excerpt: 'DAOs are redefining corporate governance structures, shifting authority to token-holders and automated smart contracts.',
    content: 'Traditional corporate hierarchies are facing competition from code-governed cooperatives. Decentralized Autonomous Organizations (DAOs) operate on blockchain technology, using smart contracts to execute decisions, manage treasuries, and distribute profits. While still facing regulatory hurdles, DAOs are managing billions in assets and proving highly efficient for remote, global developer teams.',
    thumbnailUrl: createSvgThumbnail('DAO Governance', '#4a5568'),
    category: 'Business',
    date: '2026-08-04T09:00:00Z',
    readTime: '5 min read',
    author: {
      name: 'Amara Okafor',
      avatarUrl: createSvgAvatar('AO', '#718096'),
      role: 'Web3 Architect'
    },
    likes: { heart: 15, thumbsUp: 22, insightful: 8 }
  },
  {
    id: '4',
    title: 'Design Systems in the Era of Generative Layouts',
    excerpt: 'How designers are building semantic rules to govern AI-generated interfaces, moving from pixels to logical boundaries.',
    content: 'Generative design tools can spin up full user interfaces in seconds. However, without strict constraints, these interfaces lack brand consistency and accessibility. Modern design systems are evolving to define rules, variables, and logic matrices, enabling AI engines to construct beautiful, brand-compliant layouts dynamically across devices.',
    thumbnailUrl: createSvgThumbnail('Design Systems', '#2b6cb0'),
    category: 'Design',
    date: '2026-08-03T18:00:00Z',
    readTime: '4 min read',
    author: {
      name: 'Leo Thorne',
      avatarUrl: createSvgAvatar('LT', '#4299e1'),
      role: 'UX Director'
    },
    likes: { heart: 33, thumbsUp: 50, insightful: 12 }
  },
  {
    id: '5',
    title: 'The Psychological Impact of Urban Green Spaces',
    excerpt: 'New studies show that micro-parks and green rooftops drastically reduce stress hormones and improve focus in dense urban environments.',
    content: 'As cities grow denser, nature deprivation has become a serious health concern. Biophilic urbanism seeks to integrate plants and natural elements directly into high-rises and transit corridors. Recent salivary cortisol testing indicates that spending as little as twenty minutes near urban plant installations can reduce stress indicators by up to 30 percent.',
    thumbnailUrl: createSvgThumbnail('Biophilic Cities', '#2f855a'),
    category: 'Lifestyle',
    date: '2026-08-03T15:20:00Z',
    readTime: '5 min read',
    author: {
      name: 'Clara Dupont',
      avatarUrl: createSvgAvatar('CD', '#48bb78'),
      role: 'Environmental Psychologist'
    },
    likes: { heart: 55, thumbsUp: 30, insightful: 20 }
  },
  {
    id: '6',
    title: 'Navigating Global Supply Chain Re-Shoring',
    excerpt: 'Companies are transitioning from single-source offshore setups to diversified localized production to combat geopolitical delays.',
    content: 'The era of hyper-globalized supply chains is undergoing a correction. Rising shipping tariffs, political tensions, and climate disruptions have forced companies to bring manufacturing closer to their primary consumer markets (near-shoring). While this increases production costs slightly, it significantly improves resilience and predictability.',
    thumbnailUrl: createSvgThumbnail('Supply Chains', '#7b341e'),
    category: 'Business',
    date: '2026-08-03T11:00:00Z',
    readTime: '7 min read',
    author: {
      name: 'Hans Beck',
      avatarUrl: createSvgAvatar('HB', '#dd6b20'),
      role: 'Global Logistics Consultant'
    },
    likes: { heart: 8, thumbsUp: 28, insightful: 19 }
  },
  {
    id: '7',
    title: 'Biomimicry: Engineering Solutions Inspired by Nature',
    excerpt: 'From sharkskin-inspired antibacterials to bird-flight bullet trains, nature remains the ultimate blueprint for modern engineering.',
    content: 'Evolution has solved complex structural and aerodynamic challenges over millions of years. Scientists are now analyzing biological systems to solve human design problems. For instance, the layout of high-speed train noses modeled after kingfisher bills has drastically reduced noise pollution in tunnels while increasing efficiency.',
    thumbnailUrl: createSvgThumbnail('Biomimicry Science', '#234e52'),
    category: 'Science',
    date: '2026-08-03T08:15:00Z',
    readTime: '6 min read',
    author: {
      name: 'Nadia Petrov',
      avatarUrl: createSvgAvatar('NP', '#319795'),
      role: 'Biomimetic Engineer'
    },
    likes: { heart: 29, thumbsUp: 33, insightful: 25 }
  },
  {
    id: '8',
    title: 'Redefining Typography for AR and Mixed Reality',
    excerpt: 'Traditional screen typography breaks down in 3D physical spaces. Here is how designers are approaching legibility in AR.',
    content: 'Augmented reality overlays virtual text directly onto complex, shifting physical backgrounds. This creates massive legibility problems. Spatial UI design requires dynamic kerning, self-adjusting contrast shaders, and depth-aware scale curves to ensure that text remains readable whether it is viewed under direct sunlight or a dark hallway.',
    thumbnailUrl: createSvgThumbnail('Spatial Typography', '#4c51bf'),
    category: 'Design',
    date: '2026-08-02T16:45:00Z',
    readTime: '5 min read',
    author: {
      name: 'Leo Thorne',
      avatarUrl: createSvgAvatar('LT', '#4299e1'),
      role: 'UX Director'
    },
    likes: { heart: 22, thumbsUp: 19, insightful: 11 }
  },
  {
    id: '9',
    title: 'Next-Generation Web Frameworks and Edge Rendering',
    excerpt: 'By pushing compilation and HTML hydration out to global edge nodes, web applications achieve near-instant load speeds.',
    content: 'Edge rendering leverages content delivery networks not just to cache static assets, but to execute server-side React or Vue code directly at nodes closest to the user. This removes latency delays from central database servers and guarantees dynamic, fast web page deliveries worldwide.',
    thumbnailUrl: createSvgThumbnail('Edge Frameworks', '#2c5282'),
    category: 'Tech',
    date: '2026-08-02T13:10:00Z',
    readTime: '4 min read',
    author: {
      name: 'Dr. Evelyn Sterling',
      avatarUrl: createSvgAvatar('ES', '#3182ce'),
      role: 'Principal Research Scientist'
    },
    likes: { heart: 40, thumbsUp: 62, insightful: 31 }
  },
  {
    id: '10',
    title: 'The Circular Economy: Moving Beyond Recycling',
    excerpt: 'Designers and manufacturers are engineering products for disassembly, ensuring every component can be fully reclaimed.',
    content: 'Recycling is a down-cycling process that eventually leads to landfill dumping. The circular economy, on the other hand, designs waste out of the system entirely. By using modular designs and mono-materials, products can be easily separated at their end-of-life and remanufactured without degradation of material quality.',
    thumbnailUrl: createSvgThumbnail('Circular Economy', '#276749'),
    category: 'Lifestyle',
    date: '2026-08-02T09:00:00Z',
    readTime: '6 min read',
    author: {
      name: 'Clara Dupont',
      avatarUrl: createSvgAvatar('CD', '#48bb78'),
      role: 'Environmental Psychologist'
    },
    likes: { heart: 49, thumbsUp: 27, insightful: 14 }
  },
  {
    id: '11',
    title: 'Silicon Valley Confronts the Rise of Sovereign Clouds',
    excerpt: 'Geopolitical borders are extending to the digital cloud, forcing technology giants to host localized, heavily regulated database nodes.',
    content: 'Global internet networks are fragmenting. Countries are passing sovereignty laws that mandate citizen data must reside physically inside the nation state borders. This forces tech conglomerates to break up centralized servers into local sovereign cloud systems, creating massive engineering complexity for data synchronization.',
    thumbnailUrl: createSvgThumbnail('Sovereign Cloud', '#4d2004'),
    category: 'Business',
    date: '2026-08-01T14:00:00Z',
    readTime: '7 min read',
    author: {
      name: 'Amara Okafor',
      avatarUrl: createSvgAvatar('AO', '#718096'),
      role: 'Web3 Architect'
    },
    likes: { heart: 12, thumbsUp: 26, insightful: 15 }
  },
  {
    id: '12',
    title: 'Deep Ocean Exploration: The Final Frontier on Earth',
    excerpt: 'Unmanned deep-sea rovers are discovering hundreds of unknown marine species in high-pressure hydrothermal vents.',
    content: 'We know more about the surface of Mars than we do about the ocean floor. Recent structural engineering breakthroughs in titanium alloys have enabled autonomous exploration rovers to withstand pressures at depths exceeding 8,000 meters. These expeditions are sending back video feeds of exotic lifeforms fueled by chemical synthesis rather than sunlight.',
    thumbnailUrl: createSvgThumbnail('Deep Sea Tech', '#0f3a5f'),
    category: 'Science',
    date: '2026-08-01T10:15:00Z',
    readTime: '9 min read',
    author: {
      name: 'Marcus Vance',
      avatarUrl: createSvgAvatar('MV', '#38b2ac'),
      role: 'CleanTech Analyst'
    },
    likes: { heart: 36, thumbsUp: 41, insightful: 22 }
  }
];

const techTitles = [
  'WebAssembly: Bringing Native Speeds to Web Browsers',
  'The Rise of Decentralized Storage Solutions',
  'Machine Learning Model Pruning for Mobile Devices',
  'Next-Gen Encryption: Preparing for Post-Quantum Threats'
];
const scienceTitles = [
  'Gene Editing Breakthroughs Cure Congenital Sight Impairment',
  'Asteroid Mining: Technical Feasibility and Legal Battles',
  'Atmospheric Carbon Capture Scaled with New Catalyst Catalyst',
  'Mapping the Synaptic Connectome of the Human Brain'
];
const businessTitles = [
  'Fractional Real Estate Investing via Smart Token Contracts',
  'Interest Rates and the Venture Capital Freeze: What Lies Ahead',
  'E-commerce Trends: Hyper-Personalization Using Private Local Models',
  'The Cost of Regulatory Compliance in Autonomous Trucking'
];
const designTitles = [
  'The Resurgence of Neobrutalism in Visual Layout Systems',
  'Designing Accessibility Inputs for Neurological Interfaces',
  'Skeuomorphism in Virtual Reality Navigation Cabinets',
  'Mastering Color Contrast Shaders for High-Glare Outdoor UI'
];
const lifestyleTitles = [
  'The Slow Movement: Reclaiming Time in a Hyper-Connected World',
  'Micro-Housing and Modular Furniture in Megacities',
  'Vertical Agriculture: Growing Organic Produce at Home',
  'Digital Detoxing: The Cognitive Science of Intentional Disconnection'
];

const authors = [
  { name: 'Dr. Evelyn Sterling', initials: 'ES', color: '#3182ce', role: 'Principal Research Scientist' },
  { name: 'Marcus Vance', initials: 'MV', color: '#38b2ac', role: 'CleanTech Analyst' },
  { name: 'Amara Okafor', initials: 'AO', color: '#718096', role: 'Web3 Architect' },
  { name: 'Leo Thorne', initials: 'LT', color: '#4299e1', role: 'UX Director' },
  { name: 'Clara Dupont', initials: 'CD', color: '#48bb78', role: 'Environmental Psychologist' },
  { name: 'Nadia Petrov', initials: 'NP', color: '#319795', role: 'Biomimetic Engineer' }
];

export const generateRandomArticle = (): Article => {
  const categories: Article['category'][] = ['Tech', 'Science', 'Business', 'Design', 'Lifestyle'];
  const cat = categories[Math.floor(Math.random() * categories.length)];
  let title = '';
  let excerpt = '';
  let color = '#000000';

  switch (cat) {
    case 'Tech':
      title = techTitles[Math.floor(Math.random() * techTitles.length)];
      excerpt = 'Exploring the latest paradigms and computational platforms that are restructuring the engineering and digital landscapes.';
      color = '#1a365d';
      break;
    case 'Science':
      title = scienceTitles[Math.floor(Math.random() * scienceTitles.length)];
      excerpt = 'Investigating breakthrough physical, biological, and chemical discoveries and their translation into commercial engineering.';
      color = '#2c7a7b';
      break;
    case 'Business':
      title = businessTitles[Math.floor(Math.random() * businessTitles.length)];
      excerpt = 'Analyzing shifts in investment profiles, corporate organization structures, and global logistical networks.';
      color = '#7b341e';
      break;
    case 'Design':
      title = designTitles[Math.floor(Math.random() * designTitles.length)];
      excerpt = 'Defining structural boundaries, cognitive ergonomic rules, and visual identities across diverse displays.';
      color = '#4c51bf';
      break;
    case 'Lifestyle':
      title = lifestyleTitles[Math.floor(Math.random() * lifestyleTitles.length)];
      excerpt = 'Redesigning human habits, diet patterns, and living structures to match changing climates and workload demands.';
      color = '#2f855a';
      break;
  }

  const author = authors[Math.floor(Math.random() * authors.length)];
  const id = String(Math.floor(Math.random() * 10000) + 13);
  const date = new Date(Date.now()).toISOString();

  return {
    id,
    title: `${title} (${id})`,
    excerpt,
    content: `${excerpt} This breaking report covers initial insights, current industry applications, and immediate project timelines. Experts note that this development could alter industry practices by the start of next quarter. Detailed testing is underway.`,
    thumbnailUrl: createSvgThumbnail(title.split(':')[0], color),
    category: cat,
    date,
    readTime: `${Math.floor(Math.random() * 6) + 3} min read`,
    author: {
      name: author.name,
      avatarUrl: createSvgAvatar(author.initials, author.color),
      role: author.role
    },
    likes: {
      heart: Math.floor(Math.random() * 20),
      thumbsUp: Math.floor(Math.random() * 30),
      insightful: Math.floor(Math.random() * 15)
    }
  };
};
