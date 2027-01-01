import agrimindImg from '../assets/images/project_agrimind_1798776231147.jpg';
import ecoThreadImg from '../assets/images/project_eco_thread_1798776231487.jpg';
import hnsfImg from '../assets/images/project_hnsf_1798776232418.jpg';
import aiPassportImg from '../assets/images/project_ai_passport_1798776232118.jpg';
import shikshyaImg from '../assets/images/project_shikshya_1798776232515.jpg';

export type ProjectStatus =
  | 'Live (Verified)'
  | 'Development in Progress'
  | 'Concept & Planning';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  focusAreas: string[];
  accentHex: string;
  imageUrl: string;
  imageAlt: string;
  liveUrl: string | null;
  githubUrl: string | null;
  isVerifiedLive: boolean;
  verificationNote: string;
}

export interface NetworkDomain {
  id: string;
  title: string;
  classification: string;
  summary: string;
  detail: string;
  linkedInitiative: string | null;
  coords: [number, number]; // Conceptual globe marker [lat, lon]
}

export interface SocialChannel {
  label: string;
  url: string | null;
  placeholderNote: string;
}

export interface MissionPillar {
  index: string;
  title: string;
  description: string;
}

const cleanEnv = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

/** Accepts only valid https:// URLs for external links. */
export const safeHttpsUrl = (value: string | undefined): string | null => {
  const cleaned = cleanEnv(value);
  if (!cleaned) return null;
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
};

/** Accepts either an https:// URL or a same-origin relative path starting with "/". */
export const safeEndpointUrl = (value: string | undefined): string | null => {
  const cleaned = cleanEnv(value);
  if (!cleaned) return null;
  if (cleaned.startsWith('/') && !cleaned.startsWith('//')) {
    return cleaned;
  }
  return safeHttpsUrl(cleaned);
};

export const siteConfig = {
  brandName: 'Mallik Group for Humanity',
  brandWordmark: 'Mallik Group',
  editionLabel: 'World Edition 2027',
  heroHeadline: 'MALLIK GROUP FOR HUMANITY',
  heroSubheadline: 'One Vision. Global Innovation. A Better Future.',
  brandMessage:
    'Building a better world through technology, intelligence, education, sustainability and human collaboration.',
  closingTagline: 'Technology for Humanity. Innovation Without Borders.',
  proposedRepoName: 'mallik-group-for-humanity-3d',
  proposedRepoFullName: 'lifen8721-debug/mallik-group-for-humanity-3d',
  existingReferenceUrl: 'https://mallik-group-api.netlify.app/',

  corePhilosophy: [
    'Technology should serve humanity.',
    'Knowledge should belong to everyone.',
    'Innovation should improve the future for all.',
  ],

  missionStatement:
    'We believe humanity deserves better systems. We believe technology can solve problems, education can unlock opportunities, and collaboration can build a future where innovation benefits everyone.',

  missionPillars: [
    {
      index: '01',
      title: 'Human-centred technology',
      description:
        'Building dependable tools around human dignity, privacy, accessibility, and practical everyday benefit.',
    },
    {
      index: '02',
      title: 'Accessible education',
      description:
        'Reducing barriers of geography, cost, and language so learners anywhere can acquire meaningful skills.',
    },
    {
      index: '03',
      title: 'Sustainable development',
      description:
        'Aligning software, agriculture, and production concepts with responsible environmental stewardship.',
    },
    {
      index: '04',
      title: 'Open-source innovation',
      description:
        'Favoring transparent codebases, clear documentation, and shared workflows communities can audit and improve.',
    },
    {
      index: '05',
      title: 'Global collaboration',
      description:
        'Inviting developers, educators, researchers, students, and creators to work across borders on shared goals.',
    },
    {
      index: '06',
      title: 'Equality, human dignity and inclusion',
      description:
        'Ensuring every person can learn, contribute, and benefit without discrimination, unnecessary biometric barriers, or exclusion based on background, language, ability, or status.',
    },
  ] as MissionPillar[],

  founder: {
    name: 'Niraj Mallik',
    role: 'Founder, Mallik Group for Humanity',
    message:
      'My vision is to use technology, creativity and collaboration to build solutions that make life better for humanity. I believe that the future should not belong to a few people. It should create opportunities for everyone.',
    editorialNote:
      'Founder profile details are maintained directly in src/config/siteConfig.ts. No unverified degrees, certifications, awards, or employment claims are listed here.',
  },

  existingPlatformPreservation: {
    url: 'https://mallik-group-api.netlify.app/',
    summary:
      'This headquarters application runs as a separate project so the existing live Shikshya Global AI deployment and its backend API routes remain completely untouched.',
    observedCapabilities: [
      'Dynamic Progressive Web App install support',
      'Multilingual interface (English, Nepali, Hindi, Bengali, Arabic)',
      'AI coaching and creator workflow studio interfaces',
      'Global Positive Humanity video hub and peer problem-solving group',
      'Interactive quiz arena with backend API integration',
      'Ordinary educational access should remain available without mandatory biometric data',
    ],
  },

  contact: {
    email: cleanEnv(import.meta.env.VITE_CONTACT_EMAIL),
    githubOrgUrl: safeHttpsUrl(import.meta.env.VITE_GITHUB_ORG_URL),
    mainRepoUrl: safeHttpsUrl(import.meta.env.VITE_REPO_MAIN),
    formEndpoint: safeEndpointUrl(import.meta.env.VITE_CONTACT_FORM_ENDPOINT),
    socialChannels: [
      {
        label: 'GitHub',
        url: safeHttpsUrl(import.meta.env.VITE_GITHUB_ORG_URL),
        placeholderNote: 'Configure VITE_GITHUB_ORG_URL',
      },
      {
        label: 'LinkedIn',
        url: null,
        placeholderNote: 'Verified URL pending',
      },
      {
        label: 'X / Twitter',
        url: null,
        placeholderNote: 'Verified URL pending',
      },
      {
        label: 'YouTube',
        url: null,
        placeholderNote: 'Verified URL pending',
      },
    ] as SocialChannel[],
  },

  projects: [
    {
      id: 'agrimind',
      index: '01',
      name: 'Agrimind',
      category: 'Agriculture & AI',
      status: 'Development in Progress',
      summary: 'AI-powered agriculture innovation for intelligent farming and farmer support.',
      description:
        'An agricultural innovation initiative exploring intelligent farming guidance, accessible crop knowledge, sustainable field practices, and practical digital support for farmers.',
      focusAreas: ['Intelligent farming', 'Agricultural knowledge', 'Sustainability', 'Support for farmers'],
      accentHex: '#34D399',
      imageUrl: agrimindImg,
      imageAlt: 'Terraced agricultural hills at dusk framed by soft valley mist and golden horizon light',
      liveUrl: safeHttpsUrl(import.meta.env.VITE_URL_AGRIMIND),
      githubUrl: safeHttpsUrl(import.meta.env.VITE_REPO_AGRIMIND),
      isVerifiedLive: false,
      verificationNote: 'Unverified destination — live website URL and public repository are not yet confirmed.',
    },
    {
      id: 'eco-thread',
      index: '02',
      name: 'Eco Thread',
      category: 'Sustainability & Circular Design',
      status: 'Development in Progress',
      summary: 'Sustainable innovation rooted in circular economy and responsible production.',
      description:
        'An environmental responsibility initiative focused on circular economy thinking, lower-impact material lifecycles, responsible production models, and a greener future.',
      focusAreas: ['Circular economy', 'Responsible production', 'Environmental stewardship'],
      accentHex: '#A3E635',
      imageUrl: ecoThreadImg,
      imageAlt: 'Finely woven sustainable natural linen fabric resting over dark slate stone under warm side light',
      liveUrl: safeHttpsUrl(import.meta.env.VITE_URL_ECOTHREAD),
      githubUrl: safeHttpsUrl(import.meta.env.VITE_REPO_ECOTHREAD),
      isVerifiedLive: false,
      verificationNote: 'Unverified destination — live website URL and public repository are not yet confirmed.',
    },
    {
      id: 'humanity-nepal-software-factory',
      index: '03',
      name: 'Humanity Nepal Software Factory',
      category: 'Open-Source Engineering',
      status: 'Development in Progress',
      summary: 'Software innovation focused on open-source engineering and digital empowerment.',
      description:
        'A technology and software engineering initiative dedicated to open-source collaboration, digital empowerment, reliable public tooling, and practical solutions built for humanity.',
      focusAreas: ['Open-source development', 'Digital empowerment', 'Software engineering'],
      accentHex: '#D4AF37',
      imageUrl: hnsfImg,
      imageAlt: 'Modern glass engineering studio illuminated warmly at twilight overlooking Himalayan mountain peaks',
      liveUrl: safeHttpsUrl(import.meta.env.VITE_URL_HNSF),
      githubUrl: safeHttpsUrl(import.meta.env.VITE_REPO_HNSF),
      isVerifiedLive: false,
      verificationNote: 'Unverified destination — live website URL and public repository are not yet confirmed.',
    },
    {
      id: 'ai-studio-passport-2026',
      index: '04',
      name: '2026 AI Studio Passport',
      category: 'Creative AI & Workflows',
      status: 'Concept & Planning',
      summary: 'AI innovation uniting creative tools, digital workflows, and experimentation.',
      description:
        'A creative technology initiative bringing together accessible AI tools, digital storytelling, structured intelligent workflows, and practical innovation for modern creators.',
      focusAreas: ['AI tools', 'Digital creativity', 'Intelligent workflows'],
      accentHex: '#818CF8',
      imageUrl: aiPassportImg,
      imageAlt: 'Dark sapphire optical glass prism next to a brushed gold ring on matte obsidian stone',
      liveUrl: safeHttpsUrl(import.meta.env.VITE_URL_AISTUDIO),
      githubUrl: safeHttpsUrl(import.meta.env.VITE_REPO_AISTUDIO),
      isVerifiedLive: false,
      verificationNote: 'Unverified destination — live website URL and public repository are not yet confirmed.',
    },
    {
      id: 'shikshya-global-ai',
      index: '05',
      name: 'Shikshya Global AI',
      category: 'Education & AI Learning',
      status: 'Live (Verified)',
      summary: 'Accessible learning, AI-supported education, and global knowledge sharing.',
      description:
        'An education-focused initiative delivering multilingual learning experiences, AI coaching, peer problem-solving, and creative educational tools. Standard educational access is guided by a minimum-data, non-biometric principle.',
      focusAreas: ['Accessible learning', 'AI-supported education', 'Non-biometric access', 'Global knowledge sharing'],
      accentHex: '#38BDF8',
      imageUrl: shikshyaImg,
      imageAlt: 'Grand contemporary learning hall and library lit warmly by study lamps at blue hour',
      liveUrl: safeHttpsUrl(import.meta.env.VITE_URL_SIKSHYA) ?? 'https://mallik-group-api.netlify.app/',
      githubUrl: safeHttpsUrl(import.meta.env.VITE_REPO_SIKSHYA),
      isVerifiedLive: true,
      verificationNote: 'Verified live deployment at mallik-group-api.netlify.app. Public repository URL pending verification.',
    },
  ] as ProjectItem[],

  networkDomains: [
    {
      id: 'technology',
      title: 'Technology',
      classification: 'Vision & Active Focus',
      summary: 'Human-centred web platforms, accessible software architecture, and practical AI tooling.',
      detail: 'Conceptual node representing cross-border engineering collaboration rather than a physical office.',
      linkedInitiative: 'Humanity Nepal Software Factory',
      coords: [27.7172, 85.324],
    },
    {
      id: 'education',
      title: 'Education',
      classification: 'Active Live Deployment',
      summary: 'Multilingual AI-supported education, peer learning spaces, and open knowledge sharing.',
      detail: 'Backed by the verified live deployment of Shikshya Global AI.',
      linkedInitiative: 'Shikshya Global AI',
      coords: [25.2048, 55.2708],
    },
    {
      id: 'agriculture',
      title: 'Agriculture',
      classification: 'Proposed Initiative',
      summary: 'Intelligent farming concepts and practical decision support tailored to farmers.',
      detail: 'Conceptual collaboration domain aligned with the Agrimind initiative.',
      linkedInitiative: 'Agrimind',
      coords: [28.6139, 77.209],
    },
    {
      id: 'sustainability',
      title: 'Sustainability',
      classification: 'Proposed Initiative',
      summary: 'Circular economy models and lower-impact responsible production systems.',
      detail: 'Conceptual collaboration domain aligned with the Eco Thread initiative.',
      linkedInitiative: 'Eco Thread',
      coords: [51.5072, -0.1276],
    },
    {
      id: 'research',
      title: 'Research',
      classification: 'Vision & Exploration',
      summary: 'Applied research in low-bandwidth interfaces, educational AI, and open workflows.',
      detail: 'Conceptual domain welcoming open dialogue with students and independent researchers.',
      linkedInitiative: '2026 AI Studio Passport',
      coords: [35.6762, 139.6503],
    },
    {
      id: 'humanitarian',
      title: 'Humanitarian Innovation',
      classification: 'Core Mandate',
      summary: 'Equitable, borderless digital initiatives oriented around shared human benefit.',
      detail: 'Represents the unifying purpose across all Mallik Group initiatives.',
      linkedInitiative: null,
      coords: [-1.2921, 36.8219],
    },
  ] as NetworkDomain[],

  researchTracks: [
    {
      index: '01',
      title: 'Human-Centred Applied AI',
      status: 'Active Exploration',
      description:
        'Examining how multilingual, low-friction AI tools can assist learners and creators without unnecessary complexity or exclusion.',
    },
    {
      index: '02',
      title: 'Accessible Digital Learning',
      status: 'Active (Shikshya Global AI)',
      description:
        'Exploring voice-friendly interfaces, peer problem-solving workflows, and mobile-first learning environments.',
    },
    {
      index: '03',
      title: 'Sustainable Agricultural Intelligence',
      status: 'Proposed Track (Agrimind)',
      description:
        'Investigating clear, actionable crop and sustainability knowledge delivery suited for ordinary internet connections.',
    },
    {
      index: '04',
      title: 'Circular Production Systems',
      status: 'Proposed Track (Eco Thread)',
      description:
        'Studying practical design frameworks for material longevity, traceability, and responsible manufacturing.',
    },
  ],
};
