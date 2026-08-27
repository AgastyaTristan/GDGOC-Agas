export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  year: number;
}

export interface Education {
  year: string;
  institution: string;
  degree: string;
  description: string;
}

export interface Experience {
  id: number;
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
  technologies?: string[];
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption?: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
}
