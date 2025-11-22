import { Project, ProjectCategory, SocialLink } from './types';

export const SITE_CONFIG = {
  name: "Alex Lumina",
  title: "Visual Artist & Designer",
  description: "Capturing moments and crafting identities with a focus on minimalism and emotional depth.",
  email: "hello@alexlumina.com",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Instagram", url: "https://instagram.com", iconName: "Instagram" },
  { platform: "LinkedIn", url: "https://linkedin.com", iconName: "Linkedin" },
  { platform: "Twitter", url: "https://twitter.com", iconName: "Twitter" },
  { platform: "Email", url: `mailto:${SITE_CONFIG.email}`, iconName: "Mail" },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Urban Solitude',
    category: ProjectCategory.PHOTOGRAPHY,
    description: 'A black and white exploration of loneliness in modern mega-cities. This series captures the silent moments amidst the chaos of Tokyo and New York.',
    imageUrl: 'https://picsum.photos/id/103/800/1000',
    year: '2023',
    client: 'Exhibition',
  },
  {
    id: '2',
    title: 'Nordic Essentials',
    category: ProjectCategory.BRANDING,
    description: 'Complete brand identity and packaging design for a minimalist skincare line based in Oslo. Focusing on sustainable materials and clean typography.',
    imageUrl: 'https://picsum.photos/id/20/800/600',
    year: '2024',
    client: 'Nordic Glow',
  },
  {
    id: '3',
    title: 'Abstract Forms',
    category: ProjectCategory.GRAPHIC_DESIGN,
    description: 'A series of digital posters exploring geometry and color theory. Commissioned for a modern art gallery opening.',
    imageUrl: 'https://picsum.photos/id/28/800/1000',
    year: '2023',
    client: 'MOMA SF',
  },
  {
    id: '4',
    title: 'Golden Hour Portraits',
    category: ProjectCategory.PHOTOGRAPHY,
    description: 'Editorial fashion photography shot exclusively during golden hour to capture natural warmth and texture.',
    imageUrl: 'https://picsum.photos/id/64/800/800',
    year: '2022',
    client: 'Vogue Indie',
  },
  {
    id: '5',
    title: 'Eco Coffee',
    category: ProjectCategory.BRANDING,
    description: 'Rebranding a local coffee chain to emphasize their eco-friendly practices. Included logo redesign, cup art, and interior signage.',
    imageUrl: 'https://picsum.photos/id/1060/800/600',
    year: '2024',
    client: 'Bean & Leaf',
  },
  {
    id: '6',
    title: 'Mountain Whispers',
    category: ProjectCategory.PHOTOGRAPHY,
    description: 'Landscape photography capturing the ethereal fog of the Swiss Alps.',
    imageUrl: 'https://picsum.photos/id/1036/800/1000',
    year: '2021',
    client: 'Personal Project',
  },
];