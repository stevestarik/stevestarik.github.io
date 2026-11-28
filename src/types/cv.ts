export interface ContactLink {
  label: string;
  href: string;
  external?: boolean;
  copyValue?: string;
  icon: 'linkedin';
}

export interface CVPhoto {
  alt: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface CVFrontmatter {
  name: string;
  headline: string;
  metaDescription: string;
  photo?: CVPhoto;
  contacts: ContactLink[];
}

export type Theme = 'light' | 'dark';
