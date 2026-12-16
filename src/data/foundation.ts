export interface NavItem {
  labelKey: 'about' | 'programs' | 'sacredGroves' | 'initiatives' | 'media' | 'contact';
  href: string;
}

export interface FieldSlide {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
}

export interface ImpactStory {
  id: string;
  image: string;
  alt: string;
  location: string;
  points: string[];
  linkLabel: string;
  linkHref: string;
}

export interface HighlightItem {
  id: string;
  type: 'text' | 'poster';
  tag: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  href: string;
  ctaLabel?: string;
}

export interface VoiceQuote {
  id: string;
  initials: string;
  role: string;
  quote: string;
  author: string;
}

export interface MediaItem {
  outlet: string;
  title: string;
  summary: string;
  href: string;
}

export const FOUNDATION_INFO = {
  name: 'Deshauli Foundation',
  shortName: 'DF',
  foundedYear: 2018,
  founder: 'Sadhu Ho',
  followers: '3.7K+',
  address: 'Bagunhatu, A/Block, Road No. 2, Jamshedpur, Jharkhand — 831017, India',
  mobile: '+91 73660 68344',
  mobileDisplay: '073660 68344',
  altPhones: ['7091272769', '9031738289'],
  email: 'deshaulifoundation18@gmail.com',
  registrationFormUrl: 'https://forms.gle/KEeCKac42wzNDbob7',
  dunubFormUrl: 'https://forms.gle/USGoe91Wu9WMMTtw7',
  adivasiyatFormUrl: 'https://forms.gle/C2z7cZjHT6rLqdvy5',
  social: {
    facebook: 'https://www.facebook.com/Deshaulifoundation',
    facebookReels: 'https://www.facebook.com/Deshaulifoundation/reels/',
    facebookPhotos: 'https://www.facebook.com/Deshaulifoundation/photos/',
    instagram: 'https://www.instagram.com/Deshauli%20Foundation',
    twitter: 'https://twitter.com/deshauli/',
  },
  serviceStates: [
    'Jharkhand (Kolhan & Ranchi)',
    'Odisha',
    'West Bengal (Medinipur)',
    'Chhattisgarh (Raipur)',
    'Assam',
  ],
  languages: ['Ho', 'Santali', 'Hindi', 'English', 'Odia', 'Bengali'],
  kolhanBlocks: [
    'Chaibasa',
    'Jamshedpur',
    'Seraikela',
    'Kharsawan',
    'Chakradharpur',
    'Bandgaon',
    'Manjhari',
    'Jagannathpur',
    'Tonto',
    'Khuntpani',
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { labelKey: 'about', href: '/about' },
  { labelKey: 'programs', href: '/programs' },
  { labelKey: 'sacredGroves', href: '/programs#sacred-groves' },
  { labelKey: 'initiatives', href: '/initiatives' },
  { labelKey: 'media', href: '/media' },
  { labelKey: 'contact', href: '/contact' },
];

export const FIELD_SLIDES: FieldSlide[] = [
  {
    id: 'gram-sabha',
    image: '/images/gram-sabha-dialogue.jpg',
    alt: 'Community Gram Sabha dialogue under a sacred Sal tree in Jharkhand',
    title: 'Gram Sabha & Munda-Manki Dialogue',
    description:
      'Strengthening community consensus, Diyuri participation, and legal recognition for Deshauli-Jaira community land.',
  },
  {
    id: 'shramdaan',
    image: '/images/mission-deshauli.jpg',
    alt: 'Tribal youth and elders planting native Sal saplings around a sacred grove',
    title: 'Dholadih Jaira Shramdaan & Afforestation',
    description:
      'Villagers uniting through collective labor to demarcate sacred groves with whitewashed stones and living tree fences.',
  },
  {
    id: 'tribal-art',
    image: '/images/tribal-art-youth.jpg',
    alt: 'Tribal youth painting traditional nature motifs with mineral pigments',
    title: 'Tribal Art & Youth Empowerment',
    description:
      'Nature-based painting, traditional craft, and digital design workshops opening pathways to self-employment.',
  },
];

export const IMPACT_STORIES: ImpactStory[] = [
  {
    id: 'nakti-buru',
    image: '/images/gram-sabha-dialogue.jpg',
    alt: 'Nakti Buru DUNUB half-yearly community meeting in Chakradharpur',
    location: 'Nakti Buru, Chakradharpur — Half-Yearly DUNUB Assembly',
    points: [
      'Passed 9 landmark resolutions on sacred grove documentation, legal protection as community land, and Deshauli Site Management Committees.',
      'Brought together coordinators from Chaibasa, Jamshedpur, Seraikela, Kharsawan, Chakradharpur, Bandgaon, Manjhari, Jagannathpur, Tonto, and Khuntpani.',
      'Committed to family and social welfare support for traditional Diyuris alongside strengthening Gram Sabha and Munda-Manki institutions.',
    ],
    linkLabel: 'Read All 9 Resolutions',
    linkHref: '/initiatives#resolutions',
  },
  {
    id: 'dholadih-jaira',
    image: '/images/mission-deshauli.jpg',
    alt: 'Dholadih Deshauli-Jaira beautification through community Shramdaan',
    location: 'Dholadih Village — Deshauli-Jaira Beautification (Shramdaan)',
    points: [
      'Mobilized local villagers for voluntary collective labor (Shramdaan) to clean, restore, and beautify the sacred Dholadih Jaira site.',
      'Demarcated sacred boundaries cleanly with whitewashed boundary stones while preserving natural tree canopy and soil integrity.',
      'Paired civic cleanliness drives with ongoing sapling care under #MissionDeshauli and #RallyForJungle.',
    ],
    linkLabel: 'See Conservation Model',
    linkHref: '/programs#sacred-groves',
  },
  {
    id: 'adivasiyat-ranchi',
    image: '/images/tribal-art-youth.jpg',
    alt: 'Adivasiyat Conservation Dialogue and tribal youth cultural workshops',
    location: 'Ranchi & Jamshedpur — Adivasiyat Dialogue & Youth Skills',
    points: [
      'Co-organized the state-level Adivasiyat Conservation Dialogue at Old Vidhan Sabha Auditorium, Ranchi, uniting Adivasi and Jharkhandi organizations.',
      'Conducted nature-based tribal art, traditional craft, and digital design workshops enabling tribal youth toward dignified self-employment.',
      'Partnered on All India Radio (Akashvani) broadcasts covering child protection (POCSO) and community awareness.',
    ],
    linkLabel: 'Explore Media & Broadcasts',
    linkHref: '/media',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'hl-1',
    type: 'text',
    tag: 'Ecological Conservation',
    title: 'Mission Deshauli & Living Green Fences',
    description:
      'Documenting and safeguarding ancestral Deshauli and Sarna groves across Kolhan through native afforestation and community stewardship.',
    href: '/programs#sacred-groves',
    ctaLabel: 'Learn More',
  },
  {
    id: 'hl-2',
    type: 'poster',
    tag: '#MissionDeshauli',
    title: 'Save Sacred Groves',
    subtitle: 'Kolhan • Jharkhand • Est. 2018',
    image: '/images/mission-deshauli.jpg',
    href: '/programs#sacred-groves',
  },
  {
    id: 'hl-3',
    type: 'text',
    tag: 'Culture & Livelihoods',
    title: 'Tribal Art, Warang Chiti & Akashvani Outreach',
    description:
      'Empowering Adivasi youth through art & digital workshops, preserving Ho heritage, and broadcasting social awareness on All India Radio.',
    href: '/media',
    ctaLabel: 'View Stories',
  },
  {
    id: 'hl-4',
    type: 'poster',
    tag: '#GreenKolhan',
    title: 'Adivasiyat & Youth',
    subtitle: 'Art • Identity • Self-Governance',
    image: '/images/tribal-art-youth.jpg',
    href: '/initiatives#dialogue',
  },
];

export const VOICE_QUOTES: VoiceQuote[] = [
  {
    id: 'df-charter',
    initials: 'DF',
    role: 'Core Vision',
    quote:
      'Deshauli Foundation is dedicated to following the path of transformation in harmony with the laws of nature—inspiring individuals and society through moral values and spiritual principles.',
    author: 'Deshauli Foundation Charter • Jamshedpur (Est. 2018)',
  },
  {
    id: 'sadhu-ho',
    initials: 'SH',
    role: 'Founder',
    quote:
      'When communities protect sacred Deshauli and Jaira groves with living native trees instead of concrete walls, we safeguard biodiversity, recharge groundwater, and keep ancestral heritage alive.',
    author: 'Sadhu Ho & #MissionDeshauli Field Collective',
  },
  {
    id: 'kolhan-voice',
    initials: 'KS',
    role: 'Kolhan',
    quote:
      'Our culture, our identity, our future (हमारी संस्कृति - हमारी पहचान - हमारी भविष्य)—strengthening Gram Sabhas, Diyuris, and youth across every block.',
    author: 'Adivasiyat Conservation Dialogue & DUNUB Assembly',
  },
];

export const NAKTI_BURU_RESOLUTIONS: { title: string; detail: string }[] = [
  {
    title: 'Sacred Site Survey & Documentation',
    detail: 'Systematically survey, map, and document every Deshauli-Jaira sacred grove across Kolhan villages.',
  },
  {
    title: 'Diyuri Social & Family Welfare',
    detail: 'Strengthen social respect and family welfare support systems for traditional Diyuris.',
  },
  {
    title: 'Deshauli Site Management Committees',
    detail: 'Form dedicated village-level management committees to oversee day-to-day sacred grove care.',
  },
  {
    title: 'Legal Protection as Community Land',
    detail: 'Pursue legal documentation and recognition of sacred Deshauli sites as protected community land.',
  },
  {
    title: 'Strengthening Traditional Governance',
    detail: "Empower Gram Sabha, Munda-Manki, Deyonwa, women's committees, and village committees.",
  },
  {
    title: 'Cleanliness & Plantation Drives',
    detail: 'Conduct regular native tree plantation and cleanliness drives at sacred groves and tourist spots.',
  },
  {
    title: 'District & Block Coordination',
    detail: 'Appoint active district and block coordinators to sustain grassroots monitoring and support.',
  },
  {
    title: 'Local Employment Coordination',
    detail: 'Partner across social organizations to create dignified, nature-aligned local livelihood opportunities.',
  },
  {
    title: 'Inter-State Network Expansion',
    detail: 'Extend Deshauli Foundation activities across Odisha, West Bengal, Chhattisgarh, and Assam.',
  },
];

export const MEDIA_COVERAGE: MediaItem[] = [
  {
    outlet: 'Mongabay India',
    title: 'Protecting Sacred Tribal Groves (Sarnas / Deshaulis) Through Afforestation Rather Than Concrete Walls',
    summary:
      'Highlights Deshauli Foundation’s ecological approach of planting living native tree borders around sacred groves in Jharkhand to prevent encroachment and recharge groundwater.',
    href: 'https://www.facebook.com/Deshaulifoundation',
  },
  {
    outlet: 'The Avenue Mail',
    title: 'Empowering Tribal Youth & Artists in Jamshedpur Through Nature-Based Art and Digital Design Workshops',
    summary:
      'Covers Jamshedpur training workshops equipping tribal youth with creative painting and digital design skills toward dignified self-employment.',
    href: 'https://www.facebook.com/Deshaulifoundation',
  },
  {
    outlet: 'All India Radio (Akashvani)',
    title: 'Community Awareness Broadcasts on Child Protection (POCSO) and Social Welfare',
    summary:
      'Includes the October 2025 Akashvani interview featuring Dr. Reena Godsara on child protection awareness and rural community outreach.',
    href: 'https://www.facebook.com/Deshaulifoundation/reels/',
  },
];
