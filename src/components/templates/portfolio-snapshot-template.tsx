
'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Briefcase, GraduationCap, Lightbulb, Star, Award, LanguagesIcon } from 'lucide-react';

export function PortfolioSnapshotTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  const getIconForSection = (type: string) => {
    switch(type) {
      case 'summary': return <Star size={22} className="text-primary" />;
      case 'experience': return <Briefcase size={22} className="text-primary" />;
      case 'education': return <GraduationCap size={22} className="text-primary" />;
      case 'projects': return <Lightbulb size={22} className="text-primary" />;
      case 'skills': return <Star size={22} className="text-primary" />;
      case 'certifications': return <Award size={22} className="text-primary" />;
      case 'languages': return <LanguagesIcon size={22} className="text-primary" />;
      default: return <div className="w-5 h-5 bg-primary rounded-sm" />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-background to-secondary/30 text-foreground font-sans shadow-2xl print:shadow-none portfolio-snapshot-template">
      <style jsx global>{`
        .portfolio-snapshot-template {
          width: 210mm;
          min-height: 297mm;
          margin: auto;
          display: flex;
          flex-direction: column;
        }
        @media print {
          .portfolio-snapshot-template {
            width: 100%;
            height: auto;
            margin: 0;
            box-shadow: none;
            background: white !important; /* Force white background for printing */
          }
           body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
           .portfolio-header-bg { background-color: hsl(var(--accent) / 0.1) !important; }
           .skill-pill { background-color: hsl(var(--primary) / 0.8) !important; color: hsl(var(--primary-foreground)) !important; }
        }
      `}</style>
      
      <header className="p-8 md:p-10 portfolio-header-bg bg-accent/10 relative">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent opacity-50 z-0"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
          {personalInfo.avatar && (
            <div className="shrink-0">
              <Image
                data-ai-hint="modern portrait"
                src={personalInfo.avatar}
                alt={personalInfo.name}
                width={150}
                height={150}
                className="rounded-full object-cover border-4 border-white shadow-lg"
              />
            </div>
          )}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">{personalInfo.name}</h1>
            <p className="text-xl md:text-2xl text-accent-foreground/90 mt-1">{personalInfo.title}</p>
            <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 text-xs text-muted-foreground">
              {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="flex items-center hover:text-primary"><Mail size={14} className="mr-1.5 text-accent" /> {personalInfo.email}</a>}
              {personalInfo.phone && <span className="flex items-center"><Phone size={14} className="mr-1.5 text-accent" /> {personalInfo.phone}</span>}
              {personalInfo.location && <span className="flex items-center"><MapPin size={14} className="mr-1.5 text-accent" /> {personalInfo.location}</span>}
            </div>
            <div className="mt-2 flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Linkedin size={14} className="mr-1.5 text-accent" /> LinkedIn</a>}
              {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Github size={14} className="mr-1.5 text-accent" /> GitHub</a>}
              {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary"><Globe size={14} className="mr-1.5 text-accent" /> Website</a>}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {sections.filter(s => ['summary', 'experience', 'projects'].includes(s.type)).map(section => (
            <section key={section.id}>
              <h2 className="text-2xl font-semibold text-primary mb-3 flex items-center gap-2.5">
                {getIconForSection(section.type)} {section.title}
              </h2>
              {section.type === 'summary' && <p className="text-sm text-foreground/80 leading-relaxed">{section.data}</p>}
              {section.type === 'experience' && (section.data as ExperienceEntry[]).map(exp => (
                <div key={exp.id} className="mb-4 pl-4 border-l-2 border-accent/30">
                  <h3 className="text-lg font-medium text-accent-foreground/95">{exp.jobTitle}</h3>
                  <p className="text-sm font-semibold text-muted-foreground">{exp.company} {exp.location && <span className="font-normal text-foreground/60">| {exp.location}</span>}</p>
                  <p className="text-xs text-foreground/50 mb-1.5">{exp.startDate} - {exp.endDate}</p>
                  {(exp.description || []).length > 0 && (
                    <ul className="list-disc list-outside ml-5 text-sm text-foreground/80 space-y-1 marker:text-accent/70">
                      {(exp.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                    </ul>
                  )}
                </div>
              ))}
              {section.type === 'projects' && (section.data as ProjectEntry[]).map(proj => (
                <div key={proj.id} className="mb-4">
                  <h3 className="text-lg font-medium text-accent-foreground/95">{proj.name}</h3>
                  {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mb-1.5 block">{proj.link}</a>}
                  {(proj.description || []).length > 0 && (
                    <ul className="list-disc list-outside ml-5 text-sm text-foreground/80 space-y-1 marker:text-accent/70">
                      {(proj.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                    </ul>
                  )}
                  {(proj.technologies || []).length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(proj.technologies || []).map(tech => <span key={tech} className="skill-pill text-xs bg-primary/80 text-primary-foreground px-2.5 py-0.5 rounded-full">{tech}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>

        <div className="md:col-span-1 space-y-6">
           {sections.filter(s => ['education', 'skills', 'certifications', 'languages', 'custom'].includes(s.type)).map(section => (
            <section key={section.id}>
              <h2 className="text-xl font-semibold text-primary mb-3 flex items-center gap-2.5">
                {getIconForSection(section.type)} {section.title}
              </h2>
              {section.type === 'education' && (section.data as EducationEntry[]).map(edu => (
                <div key={edu.id} className="mb-3">
                  <h3 className="text-md font-medium text-accent-foreground/95">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-foreground/50">{edu.startDate} - {edu.endDate}</p>
                  {(edu.description || []).length > 0 && (
                    <ul className="list-disc list-outside ml-4 mt-1 text-xs text-foreground/70 space-y-0.5 marker:text-accent/70">
                      {(edu.description || []).map((desc, i) => <li key={i}>{desc}</li>)}
                    </ul>
                  )}
                </div>
              ))}
              {section.type === 'skills' && (
                <div className="flex flex-wrap gap-2">
                  {(section.data as SkillEntry[]).map(skill => (
                    <span key={skill.id} className="skill-pill bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-sm">
                      {skill.name}
                      {skill.level && <span className="text-xs opacity-75 ml-1">({skill.level.slice(0,3)})</span>}
                    </span>
                  ))}
                </div>
              )}
              {section.type === 'certifications' && (section.data as CertificationEntry[]).map(cert => (
                <div key={cert.id} className="mb-2 text-sm">
                  <h3 className="font-medium text-accent-foreground/95">{cert.name}</h3>
                  <p className="text-xs text-muted-foreground">{cert.issuingOrganization}{cert.dateObtained && `, ${cert.dateObtained}`}</p>
                  {cert.link && <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">View Credential</a>}
                </div>
              ))}
              {section.type === 'languages' && (
                <ul className="space-y-1">
                  {(section.data as LanguageEntry[]).map(lang => (
                    <li key={lang.id} className="text-sm text-foreground/80">
                      {lang.name}
                      {lang.proficiency && <span className="text-xs text-foreground/60"> &ndash; {lang.proficiency}</span>}
                    </li>
                  ))}
                </ul>
              )}
              {section.type === 'custom' && section.data && typeof section.data === 'object' && 'content' in section.data && (
                 <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{(section.data as CustomSectionEntry).content}</p>
              )}
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
