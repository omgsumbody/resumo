export interface ResumeData {
  basics: {
    name: string;
    title: string;
    email: string;
    location: string;
    phone: string;
    portfolio: string;
    portfolioUrl: string;
  };
  about: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  research: ResearchItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  title: string;
  duration: string;
  dates: string;
  responsibilities: ResponsibilityItem[];
}

export interface ResponsibilityItem {
  id: string;
  text: string;
  subItems?: string[];
  link?: {
    text: string;
    url: string;
  };
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  location: string;
  dates: string;
  coursework: string[];
}

export interface SkillItem {
  id: string;
  category: string; // e.g. "Tools", "Languages", or just empty for general skills
  items: string[]; // for general skills it could just be an array of one item
}

export interface ResearchItem {
  id: string;
  category: string; // e.g. "Usability Testing", "Web Development"
  description: string;
}
