export enum ProjectCategory {
  PHOTOGRAPHY = 'Photography',
  GRAPHIC_DESIGN = 'Graphic Design',
  BRANDING = 'Branding',
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  imageUrl: string;
  year: string;
  client?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: 'Instagram' | 'Twitter' | 'Linkedin' | 'Mail';
}