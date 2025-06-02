
'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Briefcase, GraduationCap, Lightbulb, Star, Award, LanguagesIcon } from 'lucide-react';

export function CreativeTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  const getIconForSection = (type: string) => {
    switch(type) {
      case 'summary': return <Star size={20} className="text-primary" />;
      case 'experience': return <Briefcase size={20} className="text-primary" />;
      case 'education': return <GraduationCap size={20} className="text-primary" />;
      case 'projects': return <Lightbulb size={20} className="text-primary" />;
      case 'skills': return <Star size={20} className="text-primary" />; // Or a different icon
      case 'certifications': return <Award size={20} className="text-primary" />;
      case 'languages': return <LanguagesIcon size={20} className="text-primary" />;
      default: return <div className="w-5 h-5 bg-primary rounded-full" />;
    }
  }

  return (
    <div className="bg-white text-gray-700 font-sans shadow-xl print:shadow-none creative-layout">
      <style jsx global>{`
        .creative-layout {
          display: grid;
          grid-template-columns: 1fr 2.5fr; /* Sidebar and main content */
          width: 210mm; /* Default for screen */
          min-height: 297mm;
          margin: auto;
        }
        .creative-sidebar {
          background-color: hsl(var(--accent) / 0.1); /* Light accent background */
          padding: 1.5rem;
          color: hsl(var(--accent-foreground));
        }
        .creative-main {
          padding: 2rem 1.5rem;
        }
        @media print {
          .creative-layout {
            grid-template-columns: 1fr 2.5fr; /* Maintain layout for print */
            width: 100%; /* Full width within page margins for print */
            height: auto; /* Allow content to flow for multiple pages */
            margin: 0;
            padding: 0; /* Template's padding will be handled by its inner elements */
            box-shadow: none;
          }
           .creative-sidebar, .creative-main {
            padding: 1rem; /* Adjust padding for print */
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
      {/* Sidebar */}
      <aside className="creative-sidebar">
        {personalInfo.avatar && (
          <div className="mb-6 text-center">
            <Image 
              data-ai-hint="creative portrait"
              src={personalInfo.avatar} 
              alt={personalInfo.name} 
              width={120} 
              height={120} 
              className="rounded-full object-cover mx-auto border-4 border-primary"
            />
          </div>
        )}
        <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-primary">{personalInfo.name}</h1>
            <p className="text-md text-accent-foreground/90">{personalInfo.title}</p>
        </div>
        
        <div className="space-y-3 text-xs">
          {personalInfo.email && <p className="flex items-start"><Mail size={14} className="mr-2 mt-0.5 shrink-0 text-primary" /> {personalInfo.email}</p>}
          {personalInfo.phone && <p className="flex items-start"><Phone size={14} className="mr-2 mt-0.5 shrink-0 text-primary" /> {personalInfo.phone}</p>}
          {personalInfo.location && <p className="flex items-start"><MapPin size={14} className="mr-2 mt-0.5 shrink-0 text-primary" /> {personalInfo.location}</p>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Linkedin size={14} className="mr-2 text-primary" /> LinkedIn Profile</a>}
          {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Github size={14} className="mr-2 text-primary" /> GitHub Profile</a>}
          {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Globe size={14} className="mr-2 text-primary" /> Personal Website</a>}
        </div>

        {sections.filter(s => s.type === 'skills' || s.type === 'languages').map(section => (
          <section key={section.id} className="mt-8">
            <h2 className="text-lg font-semibold text-primary mb-2 flex items-center gap-2">
              {getIconForSection(section.type)} {section.title}
            </h2>
            {section.type === 'skills' && (
              <ul className="flex flex-wrap gap-2">
                {(section.data as SkillEntry[]).map(skill => (
                  <li key={skill.id} className="bg-primary/20 text-primary-foreground px-2 py-0.5 rounded text-xs">{skill.name}</li>
                ))}
              </ul>
            )}
            {section.type === 'languages' && (
              <ul className="space-y-0.5">
                {(section.data as LanguageEntry[]).map(lang => (
                  <li key={lang.id} className="text-xs">{lang.name}{lang.proficiency && <span className="text-gray-600"> ({lang.proficiency})</span>}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </aside>

      {/* Main Content */}
      <main className="creative-main">
        {sections.filter(s => s.type !== 'skills' && s.type !== 'languages').map((section) => (
          <section key={section.id} className="mb-6">
            <h2 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
               {getIconForSection(section.type)} {section.title}
            </h2>
            
            {section.type === 'summary' && <p className="text-sm leading-relaxed">{section.data}</p>}
            
            {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
              <div key={exp.id} className="mb-4 relative pl-6 before:absolute before:left-0 before:top-1.5 before:w-2.5 before:h-2.5 before:bg-accent before:rounded-full before:border-2 before:border-white after:absolute after:left-[4px] after:top-5 after:bottom-0 after:w-px after:bg-accent/30 last:after:hidden">
                <h3 className="text-md font-semibold">{exp.jobTitle}</h3>
                <p className="text-sm font-medium text-accent-foreground/80">{exp.company} {exp.location && <span className="font-normal text-gray-500">| {exp.location}</span>}</p>
                <p className="text-xs text-gray-500 mb-1">{exp.startDate} - {exp.endDate}</p>
                <ul className="list-disc list-outside ml-5 text-sm space-y-1 marker:text-accent">
                  {(exp.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
              </div>
            ))}

            {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
              <div key={edu.id} className="mb-4 relative pl-6 before:absolute before:left-0 before:top-1.5 before:w-2.5 before:h-2.5 before:bg-accent before:rounded-full before:border-2 before:border-white after:absolute after:left-[4px] after:top-5 after:bottom-0 after:w-px after:bg-accent/30 last:after:hidden">
                <h3 className="text-md font-semibold">{edu.degree}</h3>
                <p className="text-sm font-medium text-accent-foreground/80">{edu.institution} {edu.location && <span className="font-normal text-gray-500">| {edu.location}</span>}</p>
                <p className="text-xs text-gray-500 mb-1">{edu.startDate} - {edu.endDate}</p>
                 {(edu.description || []).length > 0 && (
                  <ul className="list-disc list-outside ml-5 text-sm space-y-1 marker:text-accent">
                      {(edu.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                  </ul>
                )}
              </div>
            ))}

            {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
              <div key={proj.id} className="mb-4">
                <h3 className="text-md font-semibold">{proj.name}</h3>
                {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mb-1 block">{proj.link}</a>}
                <ul className="list-disc list-outside ml-5 text-sm space-y-1 marker:text-accent">
                  {(proj.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
                {(proj.technologies || []).length > 0 && (
                  <p className="text-xs text-gray-500 mt-1"><strong>Built with:</strong> {(proj.technologies || []).join(', ')}</p>
                )}
              </div>
            ))}

            {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
              <div key={cert.id} className="mb-3">
                <h3 className="text-md font-semibold">{cert.name}</h3>
                <p className="text-sm text-gray-600">{cert.issuingOrganization}{cert.dateObtained && <span className="text-gray-500"> - {cert.dateObtained}</span>}</p>
                {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">Credential</a>}
              </div>
            ))}
            
            {section.type === 'custom' && section.data && (section.data as CustomSectionEntry).content && (
              <div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{(section.data as CustomSectionEntry).content}</p>
              </div>
            )}
          </section>
        ))}
      </main>
    </div>
  );
}
