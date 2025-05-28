
import type { ResumeData, PersonalInfo, Section, ExperienceEntry, EducationEntry, SkillEntry, ProjectEntry, SectionType, CustomSectionEntry } from '@/types/resume';
import { v4 as uuidv4 } from 'uuid'; // Assuming uuid is available or use Math.random based fallback

// Helper for UUID if uuid package is not available (as per constraints)
const generateId = (): string => {
  if (typeof uuidv4 === 'function') {
    return uuidv4();
  }
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};


export const DEFAULT_PERSONAL_INFO: PersonalInfo = {
  name: 'Your Name',
  title: 'Your Professional Title',
  email: 'your.email@example.com',
  phone: '(123) 456-7890',
  location: 'City, State',
  linkedin: 'linkedin.com/in/yourprofile',
  github: 'github.com/yourusername',
  website: 'yourwebsite.com',
  avatar: `https://placehold.co/150x150.png`,
};

export const DEFAULT_SECTIONS: Section[] = [
  {
    id: generateId(),
    type: 'summary',
    title: 'Summary',
    data: 'A brief overview of your professional background and career goals. Highlight your key skills and achievements.',
  },
  {
    id: generateId(),
    type: 'experience',
    title: 'Experience',
    data: [
      {
        id: generateId(),
        jobTitle: 'Software Engineer',
        company: 'Tech Solutions Inc.',
        location: 'San Francisco, CA',
        startDate: 'Jan 2020',
        endDate: 'Present',
        description: [
          'Developed and maintained web applications using React and Node.js.',
          'Collaborated with cross-functional teams to deliver high-quality software.',
          'Participated in code reviews and contributed to improving development processes.',
        ],
      } as ExperienceEntry,
    ],
  },
  {
    id: generateId(),
    type: 'education',
    title: 'Education',
    data: [
      {
        id: generateId(),
        degree: 'B.S. in Computer Science',
        institution: 'University of Example',
        location: 'Example City, EX',
        startDate: 'Sep 2016',
        endDate: 'May 2020',
        description: ['Relevant coursework: Data Structures, Algorithms, Web Development.'],
      } as EducationEntry,
    ],
  },
  {
    id: generateId(),
    type: 'skills',
    title: 'Skills',
    data: [
      { id: generateId(), name: 'JavaScript' },
      { id: generateId(), name: 'React' },
      { id: generateId(), name: 'Node.js' },
      { id: generateId(), name: 'Python' },
      { id: generateId(), name: 'SQL' },
    ] as SkillEntry[],
  },
  {
    id: generateId(),
    type: 'projects',
    title: 'Projects',
    data: [
      {
        id: generateId(),
        name: 'Personal Portfolio Website',
        description: ['Designed and developed a personal portfolio to showcase projects and skills.', 'Utilized Next.js and Tailwind CSS.'],
        technologies: ['Next.js', 'React', 'Tailwind CSS'],
        link: 'yourportfolio.com'
      } as ProjectEntry,
    ],
  }
];

export const getDefaultResumeData = (): ResumeData => ({
  personalInfo: { ...DEFAULT_PERSONAL_INFO },
  sections: JSON.parse(JSON.stringify(DEFAULT_SECTIONS)), // Deep copy
  meta: {
    templateId: 'modern',
    title: 'My Resume',
  },
});

export const createNewSectionData = (type: SectionType): any => {
  const id = generateId();
  switch (type) {
    case 'summary':
      return 'New summary text...';
    case 'experience':
      return [{ id, jobTitle: 'New Job', company: 'New Company', startDate: '', endDate: '', description: [''] }] as ExperienceEntry[];
    case 'education':
      return [{ id, degree: 'New Degree', institution: 'New Institution', startDate: '', endDate: '', description: [''] }] as EducationEntry[];
    case 'projects':
      return [{ id, name: 'New Project', description: [''] }] as ProjectEntry[];
    case 'skills':
      return [{ id, name: 'New Skill' }] as SkillEntry[];
    case 'certifications':
      return [{ id, name: 'New Certification', issuingOrganization: '' }];
    case 'languages':
      return [{ id, name: 'New Language' }];
    case 'custom':
      return { content: 'Custom content...' } as CustomSectionEntry;
    default:
      return {};
  }
};
