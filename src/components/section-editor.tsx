'use client';

import { useResumeContext } from '@/contexts/resume-context';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PersonalInfoForm } from './forms/personal-info-form';
import { ExperienceForm } from './forms/experience-form';
import { EducationForm } from './forms/education-form';
import { SkillsForm } from './forms/skills-form';
import { ProjectsForm } from './forms/projects-form';
import { GenericSectionForm } from './forms/generic-section-form'; // For summary, custom, certs, langs

export function SectionEditor() {
  const { isEditingSection, setIsEditingSection } = useResumeContext();

  if (!isEditingSection) return null;

  const sectionType = isEditingSection.type;
  let formComponent = null;

  // Special case for personal_info, as it's not in the `sections` array but handled similarly
  if (sectionType === 'personal_info' as any) { // Use 'as any' to allow custom type string
    formComponent = <PersonalInfoForm />;
  } else {
      switch (sectionType) {
        case 'summary':
        case 'custom':
        case 'certifications':
        case 'languages':
          formComponent = <GenericSectionForm section={isEditingSection} />;
          break;
        case 'experience':
          formComponent = <ExperienceForm section={isEditingSection} />;
          break;
        case 'education':
          formComponent = <EducationForm section={isEditingSection} />;
          break;
        case 'skills':
          formComponent = <SkillsForm section={isEditingSection} />;
          break;
        case 'projects':
          formComponent = <ProjectsForm section={isEditingSection} />;
          break;
        default:
          formComponent = <p>No editor available for this section type.</p>;
      }
  }


  return (
    <Dialog open={!!isEditingSection} onOpenChange={() => setIsEditingSection(null)}>
      <DialogContent className="sm:max-w-[600px] md:max-w-[750px] lg:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit {isEditingSection.title}</DialogTitle>
          <DialogDescription>
            Make changes to the {isEditingSection.title.toLowerCase()} section. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {formComponent}
        </div>
      </DialogContent>
    </Dialog>
  );
}
