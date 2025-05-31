import type { Template } from './template-types';
import { MinimalistTemplate } from './minimalist-template';
import { ModernTemplate } from './modern-template';
import { ClassicTemplate } from './classic-template';
import { CreativeTemplate } from './creative-template';
import { TechTemplate } from './tech-template';
import { AcademicTemplate } from './academic-template';
import { PortfolioSnapshotTemplate } from './portfolio-snapshot-template';
import { OnePageExecTemplate } from './one-page-exec-template'; // New import

export const templates: Template[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'A clean and professional template with a contemporary feel.',
    component: ModernTemplate,
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'A simple and elegant template focusing on content.',
    component: MinimalistTemplate,
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'A traditional and formal template, suitable for academic roles.',
    component: ClassicTemplate,
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'A visually distinct template with a sidebar and creative flair.',
    component: CreativeTemplate,
  },
  {
    id: 'tech',
    name: 'Tech',
    description: 'A template tailored for technical roles, highlighting skills and projects.',
    component: TechTemplate,
  },
  {
    id: 'academic',
    name: 'Academic',
    description: 'A formal and structured template, ideal for CVs and academic applications.',
    component: AcademicTemplate,
  },
  {
    id: 'portfolio-snapshot',
    name: 'Portfolio Snapshot',
    description: 'A visually engaging template to highlight key achievements and contact info.',
    component: PortfolioSnapshotTemplate,
  },
  { // New template entry
    id: 'one-page-exec',
    name: 'One-Page Exec',
    description: 'A dense, professional template designed to fit key information onto a single page.',
    component: OnePageExecTemplate,
  },
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(t => t.id === id);
};
