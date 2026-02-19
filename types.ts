export interface NavItem {
  id: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  description: string;
  category: string;
  image: string;
}

export interface ProcessStep {
  id: number;
  text: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface PhoneContact {
  name: string;
  number: string;
  display: string;
}

export interface ContentData {
  nav: NavItem[];
  hero: {
    title: string[];
    subtitle: string;
    description: string;
  };
  intro: {
    title: string;
    paragraphs: string[];
    tagline: string[];
  };
  projects: Project[];
  process: {
    title: string;
    steps: ProcessStep[];
  };
  services: Service[];
  institutional: {
    title: string;
    text: string;
  };
  contact: {
    title: string;
    phones: PhoneContact[];
    social: string;
  }
}