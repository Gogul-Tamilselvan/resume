'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";

export function ClassicTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  return (
    <div className="p-10 bg-white text-black font-serif text-base shadow-lg print:shadow-none leading-normal classic-template-container">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold">{personalInfo.name.toUpperCase()}</h1>
        <div className="mt-1 text-sm">
          <span>{personalInfo.location}</span>
          {personalInfo.phone && <span className="mx-2">|</span>}
          <span>{personalInfo.phone}</span>
          {personalInfo.email && <span className="mx-2">|</span>}
          <span>{personalInfo.email}</span>
        </div>
        {(personalInfo.linkedin || personalInfo.github || personalInfo.website) && (
          <div className="mt-1 text-sm">
            {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">LinkedIn</a>}
            {personalInfo.github && <span className="mx-1">{personalInfo.linkedin ? '|' : ''}</span>}
            {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">GitHub</a>}
            {personalInfo.website && <span className="mx-1">{(personalInfo.linkedin || personalInfo.github) ? '|' : ''}</span>}
            {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">Website</a>}
          </div>
        )}
      </header>

      {/* Sections */}
      {sections.map((section) => (
        <section key={section.id} className="mb-6">
          <h2 className="text-lg font-bold border-b border-black pb-1 mb-2">{section.title.toUpperCase()}</h2>
          
          {section.type === 'summary' && <p className="text-sm">{section.data}</p>}
          
          {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-start">
                <h3 className="text-md font-bold">{exp.jobTitle}</h3>
                <p className="text-sm text-gray-700">{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="text-sm font-semibold italic">{exp.company}{exp.location && `, ${exp.location}`}</p>
              <ul className="list-disc list-outside ml-5 mt-1 text-sm space-y-0.5">
                {(exp.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
            </div>
          ))}

          {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start">
                <h3 className="text-md font-bold">{edu.degree}</h3>
                <p className="text-sm text-gray-700">{edu.startDate} - {edu.endDate}</p>
              </div>
              <p className="text-sm font-semibold italic">{edu.institution}{edu.location && `, ${edu.location}`}</p>
              {(edu.description || []).length > 0 && (
                <ul className="list-disc list-outside ml-5 mt-1 text-sm space-y-0.5">
                  {(edu.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
              )}
            </div>
          ))}

          {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
            <div key={proj.id} className="mb-3">
              <h3 className="text-md font-bold">{proj.name}
                {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline ml-2 text-sm font-normal">(Link)</a>}
              </h3>
              <ul className="list-disc list-outside ml-5 mt-1 text-sm space-y-0.5">
                {(proj.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
              {(proj.technologies || []).length > 0 && (
                <p className="text-xs text-gray-600 mt-1"><em>Technologies:</em> {(proj.technologies || []).join(', ')}</p>
              )}
            </div>
          ))}

          {section.type === 'skills' && (
            <p className="text-sm">{(section.data as SkillEntry[]).map(skill => skill.name).join(' | ')}</p>
          )}

          {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
            <div key={cert.id} className="mb-2 text-sm">
              <span className="font-bold">{cert.name}</span> - {cert.issuingOrganization}
              {cert.dateObtained && `, ${cert.dateObtained}`}
              {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline ml-1 text-xs">(View)</a>}
            </div>
          ))}

          {section.type === 'languages' && (
            <p className="text-sm">
              {(section.data as LanguageEntry[]).map(lang => 
                `${lang.name}${lang.proficiency ? ` (${lang.proficiency})` : ''}`
              ).join(' | ')}
            </p>
          )}
          
          {section.type === 'custom' && section.data && (section.data as CustomSectionEntry).content && (
            <div>
              <p className="text-sm whitespace-pre-wrap">{(section.data as CustomSectionEntry).content}</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
