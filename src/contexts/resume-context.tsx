
'use client';

import type { ReactNode, RefObject } from 'react';
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ResumeData, Section, SectionType, PersonalInfo, ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry } from '@/types/resume';
import { SECTION_CONFIG } from '@/types/resume';
import { getDefaultResumeData, createNewSectionData } from '@/lib/resume-utils';
import { v4 as uuidv4 } from 'uuid';

// Helper for UUID if uuid package is not available (as per constraints)
const generateId = (): string => {
  if (typeof uuidv4 === 'function') {
    return uuidv4();
  }
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};


interface ResumeContextType {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  updatePersonalInfo: (updatedInfo: Partial<PersonalInfo>) => void;
  addSection: (type: SectionType) => void;
  updateSection: (sectionId: string, updatedData: any, newTitle?: string) => void;
  deleteSection: (sectionId: string) => void;
  updateSectionTitle: (sectionId: string, newTitle: string) => void;
  selectedTemplateId: string;
  setSelectedTemplateId: (id: string) => void;
  isEditingSection: Section | null;
  setIsEditingSection: (section: Section | null) => void;
  
  addListItem: (sectionId: string, itemType: SectionType) => void;
  updateListItem: (sectionId: string, itemId: string, updatedItemData: any) => void;
  deleteListItem: (sectionId: string, itemId: string) => void;

  resumePreviewRef: RefObject<HTMLDivElement>; // Added for react-to-print
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [resumeData, setResumeData] = useState<ResumeData>(getDefaultResumeData());
  const [selectedTemplateId, setSelectedTemplateIdState] = useState<string>(resumeData.meta.templateId);
  const [isEditingSection, setIsEditingSection] = useState<Section | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const resumePreviewRef = React.useRef<HTMLDivElement>(null); // Ref for react-to-print

  useEffect(() => {
    const storedResumeData = localStorage.getItem('resumeFlowData');
    if (storedResumeData) {
      try {
        const parsedData = JSON.parse(storedResumeData);
        setResumeData(parsedData);
        setSelectedTemplateIdState(parsedData.meta.templateId || 'modern');
      } catch (error) {
        console.error("Failed to parse resume data from localStorage", error);
        setResumeData(getDefaultResumeData());
      }
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('resumeFlowData', JSON.stringify(resumeData));
    }
  }, [resumeData, isInitialized]);

  const updatePersonalInfo = (updatedInfo: Partial<PersonalInfo>) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...updatedInfo },
    }));
  };

  const addSection = (type: SectionType) => {
    const newSection: Section = {
      id: generateId(),
      type,
      title: SECTION_CONFIG[type].defaultTitle,
      data: createNewSectionData(type),
    };
    setResumeData(prev => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));
    setIsEditingSection(newSection);
  };

  const updateSection = (sectionId: string, updatedData: any, newTitle?: string) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(sec =>
        sec.id === sectionId ? { ...sec, data: updatedData, title: newTitle ?? sec.title } : sec
      ),
    }));
  };
  
  const updateSectionTitle = (sectionId: string, newTitle: string) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(sec =>
        sec.id === sectionId ? { ...sec, title: newTitle } : sec
      ),
    }));
  };

  const deleteSection = (sectionId: string) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.filter(sec => sec.id !== sectionId),
    }));
  };

  const setSelectedTemplateId = (id: string) => {
    setSelectedTemplateIdState(id);
    setResumeData(prev => ({
      ...prev,
      meta: { ...prev.meta, templateId: id },
    }));
  };

  const addListItem = (sectionId: string, itemType: SectionType) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(sec => {
        if (sec.id === sectionId && Array.isArray(sec.data)) {
          let newItem: any;
          const newItemId = generateId();
          switch (itemType) {
            case 'experience': newItem = { id: newItemId, jobTitle: '', company: '', startDate: '', endDate: '', description: [''] } as ExperienceEntry; break;
            case 'education': newItem = { id: newItemId, degree: '', institution: '', startDate: '', endDate: '', description: [''] } as EducationEntry; break;
            case 'projects': newItem = { id: newItemId, name: '', description: [''] } as ProjectEntry; break;
            case 'skills': newItem = { id: newItemId, name: '' } as SkillEntry; break;
            case 'certifications': newItem = { id: newItemId, name: '', issuingOrganization: '' } as CertificationEntry; break;
            case 'languages': newItem = { id: newItemId, name: '' } as LanguageEntry; break;
            default: newItem = { id: newItemId };
          }
          return { ...sec, data: [...sec.data, newItem] };
        }
        return sec;
      }),
    }));
  };

  const updateListItem = (sectionId: string, itemId: string, updatedItemData: any) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(sec => {
        if (sec.id === sectionId && Array.isArray(sec.data)) {
          return {
            ...sec,
            data: sec.data.map((item: any) => item.id === itemId ? { ...item, ...updatedItemData } : item),
          };
        }
        return sec;
      }),
    }));
  };

  const deleteListItem = (sectionId: string, itemId: string) => {
     setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(sec => {
        if (sec.id === sectionId && Array.isArray(sec.data)) {
          return { ...sec, data: sec.data.filter((item: any) => item.id !== itemId) };
        }
        return sec;
      }),
    }));
  };


  return (
    <ResumeContext.Provider value={{
      resumeData,
      setResumeData,
      updatePersonalInfo,
      addSection,
      updateSection,
      deleteSection,
      updateSectionTitle,
      selectedTemplateId,
      setSelectedTemplateId,
      isEditingSection,
      setIsEditingSection,
      addListItem,
      updateListItem,
      deleteListItem,
      resumePreviewRef, // Provide the ref
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResumeContext = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResumeContext must be used within a ResumeProvider');
  }
  return context;
};
