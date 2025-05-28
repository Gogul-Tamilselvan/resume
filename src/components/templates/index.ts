import type { Template } from './template-types';
import { MinimalistTemplate } from './minimalist-template';
import { ModernTemplate } from './modern-template';
import { ClassicTemplate } from './classic-template';
import { CreativeTemplate } from './creative-template';
import { TechTemplate } from './tech-template';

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
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(t => t.id === id);
};
