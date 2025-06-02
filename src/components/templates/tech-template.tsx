
'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Code, Terminal, GitBranch, Database, Cloud } from 'lucide-react';

export function TechTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  return (
    <div className="p-6 md:p-8 bg-gray-50 text-gray-800 font-mono shadow-lg print:shadow-none tech-resume">
      <style jsx global>{`
        .tech-resume {
          width: 210mm; /* Default for screen */
          min-height: 297mm;
          margin: auto;
        }
        .tech-resume h2 {
          color: hsl(var(--primary)); 
        }
        .tech-resume h3 {
           color: hsl(var(--accent)); 
        }
        .skill-tag {
          background-color: hsl(var(--primary) / 0.8);
          color: hsl(var(--primary-foreground));
          padding: 0.25rem 0.75rem;
          border-radius: 0.25rem;
          font-size: 0.75rem; /* 12px */
          display: inline-block;
        }
         @media print {
          .tech-resume {
            width: 100%; /* Full width within page margins for print */
            height: auto; /* Allow content to flow for multiple pages */
            margin: 0;
            padding: 0; /* Template's own padding (p-6/p-8 on root div) will act as content padding */
            box-shadow: none;
            background-color: white !important; /* Ensure background is white for printing */
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .skill-tag {
            background-color: hsl(var(--primary)) !important; /* Ensure theme color for print */
            color: hsl(var(--primary-foreground)) !important; /* Ensure theme color for print */
            border: 1px solid hsl(var(--primary)) !important; 
          }
        }
      `}</style>
      <header className="mb-8 border-b-2 border-primary pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-accent">{personalInfo.name}</h1>
            <p className="text-lg text-gray-700">{personalInfo.title}</p>
          </div>
          {personalInfo.avatar && (
            <Image 
              data-ai-hint="tech avatar"
              src={personalInfo.avatar} 
              alt={personalInfo.name} 
              width={80} 
              height={80} 
              className="rounded-md object-cover border-2 border-accent"
            />
          )}
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1 text-xs text-gray-600">
          {personalInfo.email && <span className="flex items-center"><Mail size={14} className="mr-2 text-primary" /> {personalInfo.email}</span>}
          {personalInfo.phone && <span className="flex items-center"><Phone size={14} className="mr-2 text-primary" /> {personalInfo.phone}</span>}
          {personalInfo.location && <span className="flex items-center"><MapPin size={14} className="mr-2 text-primary" /> {personalInfo.location}</span>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent"><Linkedin size={14} className="mr-2 text-primary" /> LinkedIn</a>}
          {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent"><Github size={14} className="mr-2 text-primary" /> GitHub</a>}
          {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent"><Globe size={14} className="mr-2 text-primary" /> Portfolio</a>}
        </div>
      </header>

      {sections.map((section) => (
        <section key={section.id} className="mb-6">
          <h2 className="text-xl font-semibold mb-2 flex items-center"><Code size={20} className="mr-2" /> {section.title}</h2>
          
          {section.type === 'summary' && <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{section.data}</p>}
          
          {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
            <div key={exp.id} className="mb-4 ml-2 pl-4 border-l-2 border-accent/30">
              <h3 className="text-md font-medium">{exp.jobTitle} <span className="text-sm font-normal text-gray-600">@ {exp.company}</span></h3>
              <p className="text-xs text-gray-500 mb-1">{exp.location && `${exp.location} | `}{exp.startDate} - {exp.endDate}</p>
              <ul className="text-sm text-gray-700 space-y-1">
                {(exp.description || []).map((desc, i) => <li key={i} className="before:content-['>_'] before:mr-2 before:text-accent">{desc}</li>)}
              </ul>
            </div>
          ))}

          {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
            <div key={edu.id} className="mb-4 ml-2 pl-4 border-l-2 border-accent/30">
              <h3 className="text-md font-medium">{edu.degree}</h3>
              <p className="text-sm font-normal text-gray-600">{edu.institution} {edu.location && <span className="text-gray-500">| {edu.location}</span>}</p>
              <p className="text-xs text-gray-500 mb-1">{edu.startDate} - {edu.endDate}</p>
              {(edu.description || []).length > 0 && (
                 <ul className="text-sm text-gray-700 space-y-1">
                    {(edu.description || []).map((desc, i) => <li key={i} className="before:content-['>_'] before:mr-2 before:text-accent">{desc}</li>)}
                 </ul>
              )}
            </div>
          ))}

          {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
            <div key={proj.id} className="mb-4 ml-2 pl-4 border-l-2 border-accent/30">
              <h3 className="text-md font-medium">{proj.name}</h3>
              {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mb-1 block flex items-center"><GitBranch size={12} className="mr-1" /> {proj.link}</a>}
              <ul className="text-sm text-gray-700 space-y-1">
                {(proj.description || []).map((desc, i) => <li key={i} className="before:content-['>_'] before:mr-2 before:text-accent">{desc}</li>)}
              </ul>
              {(proj.technologies || []).length > 0 && (
                <div className="mt-2">
                  <strong className="text-xs text-gray-500">Tech Stack:</strong>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {(proj.technologies || []).map((tech, i) => <span key={i} className="skill-tag">{tech}</span>)}
                  </div>
                </div>
              )}
            </div>
          ))}

          {section.type === 'skills' && (
            <div className="flex flex-wrap gap-2">
              {(section.data as SkillEntry[]).map(skill => (
                <span key={skill.id} className="skill-tag">
                  {skill.name}
                  {skill.level && <em className="text-xs opacity-70 ml-1">({skill.level.substring(0,3)})</em>}
                </span>
              ))}
            </div>
          )}

          {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
            <div key={cert.id} className="mb-3 text-sm">
              <h3 className="text-md font-medium inline">{cert.name} </h3> 
              <span className="text-gray-600">- {cert.issuingOrganization}</span>
              {cert.dateObtained && <span className="text-gray-500 text-xs"> ({cert.dateObtained})</span>}
              {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline ml-2">Verify</a>}
            </div>
          ))}

          {section.type === 'languages' && (
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(section.data as LanguageEntry[]).map(lang => (
                <li key={lang.id} className="text-sm text-gray-700 p-2 bg-gray-100 rounded-md">
                  {lang.name}
                  {lang.proficiency && <span className="block text-xs text-gray-500">{lang.proficiency}</span>}
                </li>
              ))}
            </ul>
          )}
          
          {section.type === 'custom' && section.data && (section.data as CustomSectionEntry).content && (
            <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap before:content-['//_'] before:mr-1 before:text-accent">
              {(section.data as CustomSectionEntry).content}
            </div>
          )}
        </section>
      ))}
      <footer className="text-center text-xs text-gray-400 mt-8 pt-4 border-t border-gray-300">
        Generated with ResumeFlow
      </footer>
    </div>
  );
}
