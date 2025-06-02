
'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

export function ModernTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  return (
    <div className="p-6 md:p-8 bg-white text-gray-800 font-sans shadow-lg print:shadow-none A4-ish">
      <style jsx global>{`
        .A4-ish {
          width: 210mm; /* Default for screen, constrained by max-w in parent */
          min-height: 297mm; /* Use min-height for content flexibility */
          margin: auto; /* Center on screen */
        }
        @media print {
          .A4-ish {
            width: 100%; /* Full width within page margins for print */
            height: auto; /* Allow content to flow for multiple pages */
            margin: 0;
            padding: 0; /* Template's own padding (p-6/p-8 on root div) will act as content padding */
            box-shadow: none;
          }
          body {
            -webkit-print-color-adjust: exact; /* Ensures colors print in Chrome/Safari */
            print-color-adjust: exact; /* Standard */
          }
        }
      `}</style>
      <header className="flex items-center mb-8">
        {personalInfo.avatar && (
          <div className="mr-6 shrink-0">
            <Image 
              data-ai-hint="professional portrait"
              src={personalInfo.avatar} 
              alt={personalInfo.name} 
              width={100} 
              height={100} 
              className="rounded-full object-cover"
            />
          </div>
        )}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary">{personalInfo.name}</h1>
          <p className="text-xl text-accent-foreground/80">{personalInfo.title}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            {personalInfo.email && <span className="flex items-center"><Mail size={14} className="mr-1 text-accent" /> {personalInfo.email}</span>}
            {personalInfo.phone && <span className="flex items-center"><Phone size={14} className="mr-1 text-accent" /> {personalInfo.phone}</span>}
            {personalInfo.location && <span className="flex items-center"><MapPin size={14} className="mr-1 text-accent" /> {personalInfo.location}</span>}
          </div>
           <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Linkedin size={14} className="mr-1 text-accent" /> LinkedIn</a>}
            {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Github size={14} className="mr-1 text-accent" /> GitHub</a>}
            {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Globe size={14} className="mr-1 text-accent" /> Website</a>}
          </div>
        </div>
      </header>

      {sections.map((section) => (
        <section key={section.id} className="mb-6">
          <h2 className="text-lg md:text-xl font-semibold text-primary border-b-2 border-primary/30 pb-1 mb-3">{section.title}</h2>
          
          {section.type === 'summary' && <p className="text-sm text-gray-700 leading-relaxed">{section.data}</p>}
          
          {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
            <div key={exp.id} className="mb-4">
              <h3 className="text-md md:text-lg font-medium">{exp.jobTitle}</h3>
              <p className="text-sm font-semibold text-accent">{exp.company} {exp.location && <span className="font-normal text-gray-500">| {exp.location}</span>}</p>
              <p className="text-xs text-gray-500 mb-1">{exp.startDate} - {exp.endDate}</p>
              <ul className="list-disc list-outside ml-5 text-sm text-gray-700 space-y-1">
                {(exp.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
            </div>
          ))}

          {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
            <div key={edu.id} className="mb-4">
              <h3 className="text-md md:text-lg font-medium">{edu.degree}</h3>
              <p className="text-sm font-semibold text-accent">{edu.institution} {edu.location && <span className="font-normal text-gray-500">| {edu.location}</span>}</p>
              <p className="text-xs text-gray-500 mb-1">{edu.startDate} - {edu.endDate}</p>
              {(edu.description || []).length > 0 && (
                 <ul className="list-disc list-outside ml-5 text-sm text-gray-700 space-y-1">
                    {(edu.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                 </ul>
              )}
            </div>
          ))}

          {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
            <div key={proj.id} className="mb-4">
              <h3 className="text-md md:text-lg font-medium">{proj.name}</h3>
              {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mb-1 block">{proj.link}</a>}
              <ul className="list-disc list-outside ml-5 text-sm text-gray-700 space-y-1">
                {(proj.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
              {(proj.technologies || []).length > 0 && (
                <p className="text-xs text-gray-500 mt-1"><strong>Technologies:</strong> {(proj.technologies || []).join(', ')}</p>
              )}
            </div>
          ))}

          {section.type === 'skills' && (
            <ul className="flex flex-wrap gap-2">
              {(section.data as SkillEntry[]).map(skill => (
                <li key={skill.id} className="bg-accent/10 text-accent-foreground/80 px-3 py-1 rounded text-sm">{skill.name}</li>
              ))}
            </ul>
          )}

          {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
            <div key={cert.id} className="mb-3">
              <h3 className="text-md font-medium">{cert.name}</h3>
              <p className="text-sm text-gray-600">{cert.issuingOrganization}{cert.dateObtained && <span className="text-gray-500"> - {cert.dateObtained}</span>}</p>
              {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">View Credential</a>}
            </div>
          ))}

          {section.type === 'languages' && (
            <ul className="space-y-1">
              {(section.data as LanguageEntry[]).map(lang => (
                <li key={lang.id} className="text-sm text-gray-700">{lang.name}{lang.proficiency && <span className="text-gray-500 text-xs"> - {lang.proficiency}</span>}</li>
              ))}
            </ul>
          )}
          
          {section.type === 'custom' && section.data && (section.data as CustomSectionEntry).content && (
            <div>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{(section.data as CustomSectionEntry).content}</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
