
'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

export function AcademicTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  return (
    <div className="p-10 bg-white text-gray-900 font-['Georgia',_serif] text-base shadow-md print:shadow-none leading-relaxed academic-template">
      <style jsx global>{`
        .academic-template {
          width: 210mm;
          min-height: 297mm;
          margin: auto;
        }
        @media print {
          .academic-template {
            width: 100%;
            height: auto;
            margin: 0;
            box-shadow: none;
            background-color: white !important;
          }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-center mb-1">{personalInfo.name}</h1>
        <div className="text-center text-xs text-gray-700 mb-4">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.phone && <span className="mx-1">|</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <span className="mx-1">|</span>}
          {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="hover:text-primary">{personalInfo.email}</a>}
        </div>
        <div className="text-center text-xs text-gray-700 flex justify-center space-x-3">
            {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center"><Linkedin size={12} className="mr-1"/>LinkedIn</a>}
            {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center"><Github size={12} className="mr-1"/>GitHub</a>}
            {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center"><Globe size={12} className="mr-1"/>Website</a>}
        </div>
      </header>

      {sections.map((section) => (
        <section key={section.id} className="mb-5">
          <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-1 mb-2 text-gray-800">{section.title}</h2>
          
          {section.type === 'summary' && <p className="text-sm text-gray-700">{section.data}</p>}
          
          {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-md font-medium text-gray-800">{exp.jobTitle}</h3>
                <p className="text-xs text-gray-600">{exp.startDate} &ndash; {exp.endDate}</p>
              </div>
              <p className="text-sm italic text-gray-700">{exp.company}{exp.location && `, ${exp.location}`}</p>
              {(exp.description || []).length > 0 && (
                <ul className="list-disc list-outside ml-5 mt-1 text-sm text-gray-700 space-y-0.5">
                  {(exp.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
              )}
            </div>
          ))}

          {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-md font-medium text-gray-800">{edu.degree}</h3>
                <p className="text-xs text-gray-600">{edu.startDate} &ndash; {edu.endDate}</p>
              </div>
              <p className="text-sm italic text-gray-700">{edu.institution}{edu.location && `, ${edu.location}`}</p>
              {(edu.description || []).length > 0 && (
                <ul className="list-disc list-outside ml-5 mt-1 text-sm text-gray-700 space-y-0.5">
                  {(edu.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
              )}
            </div>
          ))}

          {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
            <div key={proj.id} className="mb-3">
              <h3 className="text-md font-medium text-gray-800">{proj.name}
                {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-2 text-xs font-normal">(Link)</a>}
              </h3>
              {(proj.description || []).length > 0 && (
                <ul className="list-disc list-outside ml-5 mt-1 text-sm text-gray-700 space-y-0.5">
                  {(proj.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
              )}
              {(proj.technologies || []).length > 0 && (
                <p className="text-xs text-gray-600 mt-1"><em>Technologies:</em> {(proj.technologies || []).join(', ')}</p>
              )}
            </div>
          ))}

          {section.type === 'skills' && (
            <div className="text-sm text-gray-700">
              {(section.data as SkillEntry[]).map(skill => (
                <span key={skill.id} className="inline-block mr-2 mb-1">
                  {skill.name}{skill.level && <span className="text-xs text-gray-600"> ({skill.level})</span>}
                </span>
              ))}
            </div>
          )}

          {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
            <div key={cert.id} className="mb-2 text-sm text-gray-700">
              <span className="font-medium text-gray-800">{cert.name}</span>, {cert.issuingOrganization}
              {cert.dateObtained && <span className="text-gray-600">, {cert.dateObtained}</span>}
              {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1 text-xs">(Credential)</a>}
            </div>
          ))}

          {section.type === 'languages' && (
            <p className="text-sm text-gray-700">
              {(section.data as LanguageEntry[]).map(lang => 
                `${lang.name}${lang.proficiency ? ` (${lang.proficiency})` : ''}`
              ).join('; ')}
            </p>
          )}
          
          {section.type === 'custom' && section.data && (section.data as CustomSectionEntry).content && (
            <div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{(section.data as CustomSectionEntry).content}</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
