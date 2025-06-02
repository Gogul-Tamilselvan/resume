'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import Image from 'next/image';

export function MinimalistTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  return (
    <div className="p-8 bg-white text-gray-800 font-sans text-sm shadow-lg print:shadow-none minimalist-template-container">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">{personalInfo.name}</h1>
        <p className="text-lg text-gray-600">{personalInfo.title}</p>
        <div className="mt-2 text-xs text-gray-500">
          <span>{personalInfo.email}</span>
          {personalInfo.phone && <span className="mx-2">|</span>}
          <span>{personalInfo.phone}</span>
          {personalInfo.location && <span className="mx-2">|</span>}
          <span>{personalInfo.location}</span>
          {personalInfo.linkedin && (
            <>
              <span className="mx-2">|</span>
              <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary">LinkedIn</a>
            </>
          )}
          {personalInfo.github && (
            <>
              <span className="mx-2">|</span>
              <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub</a>
            </>
          )}
        </div>
      </header>

      {/* Sections */}
      {sections.map((section) => (
        <section key={section.id} className="mb-6">
          <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-1 mb-3">{section.title}</h2>
          {section.type === 'summary' && <p className="text-gray-700 leading-relaxed">{section.data}</p>}
          
          {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
            <div key={exp.id} className="mb-4">
              <h3 className="text-md font-semibold">{exp.jobTitle} <span className="text-gray-600 font-normal">at {exp.company}</span></h3>
              <p className="text-xs text-gray-500">{exp.location} | {exp.startDate} - {exp.endDate}</p>
              <ul className="list-disc list-inside mt-1 text-gray-700 text-sm">
                {(exp.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
            </div>
          ))}

          {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
            <div key={edu.id} className="mb-4">
              <h3 className="text-md font-semibold">{edu.degree} <span className="text-gray-600 font-normal">from {edu.institution}</span></h3>
              <p className="text-xs text-gray-500">{edu.location} | {edu.startDate} - {edu.endDate}</p>
              {(edu.description || []).length > 0 && (
                 <ul className="list-disc list-inside mt-1 text-gray-700 text-sm">
                    {(edu.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                 </ul>
              )}
            </div>
          ))}

          {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
            <div key={proj.id} className="mb-4">
              <h3 className="text-md font-semibold">{proj.name}</h3>
              {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">{proj.link}</a>}
              <ul className="list-disc list-inside mt-1 text-gray-700 text-sm">
                {(proj.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
              {(proj.technologies || []).length > 0 && (
                <p className="text-xs text-gray-500 mt-1">Technologies: {(proj.technologies || []).join(', ')}</p>
              )}
            </div>
          ))}

          {section.type === 'skills' && (
            <ul className="flex flex-wrap gap-2">
              {(section.data as SkillEntry[]).map(skill => (
                <li key={skill.id} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs">{skill.name}</li>
              ))}
            </ul>
          )}
           {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
            <div key={cert.id} className="mb-2">
              <h3 className="text-md font-semibold">{cert.name}</h3>
              <p className="text-xs text-gray-500">{cert.issuingOrganization}{cert.dateObtained && ` - ${cert.dateObtained}`}</p>
              {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">View Certificate</a>}
            </div>
          ))}

          {section.type === 'languages' && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {(section.data as LanguageEntry[]).map(lang => (
                <li key={lang.id} className="text-gray-700">{lang.name}{lang.proficiency && <span className="text-gray-500 text-xs"> ({lang.proficiency})</span>}</li>
              ))}
            </ul>
          )}
          
          {section.type === 'custom' && section.data && (section.data as CustomSectionEntry).content && (
            <div>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{(section.data as CustomSectionEntry).content}</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
