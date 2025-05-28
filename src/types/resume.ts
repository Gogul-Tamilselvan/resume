export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
  avatar?: string; // URL or base64 string
}

export interface ExperienceEntry {
  id: string;
  jobTitle: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string; // 'Present' or a date
  description: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  startDate: string;
  endDate: string; // 'Present' or a date
  description?: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string[];
  technologies?: string[];
  link?: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'; // Optional
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuingOrganization: string;
  dateObtained?: string;
  link?: string;
}

export interface LanguageEntry {
  id: string;
  name: string;
  proficiency?: 'Basic' | 'Conversational' | 'Fluent' | 'Native';
}

export interface CustomSectionEntry {
  // No 'id' or 'title' here as they are part of the parent Section object
  content: string; // Could be markdown or plain text
}

export type SectionType =
  | 'summary'
  | 'experience'
  | 'education'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'languages'
  | 'custom';

export interface Section {
  id: string;
  type: SectionType;
  title: string; // Display title for the section, e.g., "Work Experience"
  data: any; // This will be typed more specifically based on SectionType
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  sections: Section[];
  meta: {
    templateId: string;
    title: string; // e.g. "John Doe - Software Engineer Resume"
  };
}

export const SECTION_CONFIG: Record<SectionType, { defaultTitle: string, isList?: boolean }> = {
  summary: { defaultTitle: 'Summary' },
  experience: { defaultTitle: 'Experience', isList: true },
  education: { defaultTitle: 'Education', isList: true },
  projects: { defaultTitle: 'Projects', isList: true },
  skills: { defaultTitle: 'Skills', isList: true },
  certifications: { defaultTitle: 'Certifications', isList: true },
  languages: { defaultTitle: 'Languages', isList: true },
  custom: { defaultTitle: 'Custom Section' }, // For custom, data will be CustomSectionEntry { content: string }
};
