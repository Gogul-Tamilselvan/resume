
'use client';
import type { TemplateProps } from "./template-types";
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillEntry, CertificationEntry, LanguageEntry, CustomSectionEntry } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

export function OnePageExecTemplate({ data }: TemplateProps) {
  const { personalInfo, sections } = data;

  // Helper to prioritize sections for a one-page view
  const prioritizedSections = ['summary', 'experience', 'education', 'skills'];
  const filteredSections = sections.filter(s => prioritizedSections.includes(s.type))
                                  .sort((a, b) => prioritizedSections.indexOf(a.type) - prioritizedSections.indexOf(b.type));
  const otherSections = sections.filter(s => !prioritizedSections.includes(s.type));


  return (
    <div className="p-6 bg-white text-gray-800 font-sans text-xs shadow-lg print:shadow-none leading-snug one-page-exec-template">
      <style jsx global>{`
        .one-page-exec-template {
          width: 210mm;
          min-height: 297mm; /* A4 height */
          max-height: 297mm; /* Try to enforce one page */
          overflow: hidden; /* Hide overflow to enforce one page */
          margin: auto;
          font-size: 9pt; /* Smaller base font for density */
          line-height: 1.3;
        }
        .one-page-exec-template h1, .one-page-exec-template h2, .one-page-exec-template h3 {
          color: hsl(var(--primary));
        }
        .one-page-exec-template .section-title {
          font-size: 11pt;
          font-weight: bold;
          color: hsl(var(--primary));
          border-bottom: 1px solid hsl(var(--primary) / 0.4);
          padding-bottom: 2px;
          margin-bottom: 6px;
        }
        .one-page-exec-template .contact-info span, .one-page-exec-template .contact-info a {
          display: inline-flex;
          align-items: center;
          margin-right: 10px;
          font-size: 8pt;
        }
        .one-page-exec-template .contact-info svg {
           color: hsl(var(--accent));
           margin-right: 3px;
        }
        .one-page-exec-template ul {
          list-style-position: outside;
          margin-left: 1em;
        }
        .one-page-exec-template li {
          margin-bottom: 2px;
        }

        @media print {
          .one-page-exec-template {
            width: 100%;
            height: 100%; /* Try to fit to printed page */
            max-height: none; /* Allow content to flow if it must */
            overflow: visible; /* Ensure all content is printable */
            margin: 0;
            box-shadow: none;
            background-color: white !important;
            font-size: 9pt !important; /* Explicitly set font size for print */
          }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <header className="mb-4 text-center">
        <h1 className="text-2xl font-bold tracking-tight">{personalInfo.name}</h1>
        {personalInfo.title && <p className="text-md text-gray-700">{personalInfo.title}</p>}
        <div className="mt-1 contact-info flex flex-wrap justify-center">
          {personalInfo.email && <span><Mail size={10}/>{personalInfo.email}</span>}
          {personalInfo.phone && <span><Phone size={10}/>{personalInfo.phone}</span>}
          {personalInfo.location && <span><MapPin size={10}/>{personalInfo.location}</span>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer"><Linkedin size={10}/>LinkedIn</a>}
          {personalInfo.github && <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer"><Github size={10}/>GitHub</a>}
          {personalInfo.website && <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer"><Globe size={10}/>Website</a>}
        </div>
      </header>

      {filteredSections.map((section) => (
        <section key={section.id} className="mb-3">
          <h2 className="section-title">{section.title.toUpperCase()}</h2>
          
          {section.type === 'summary' && <p className="text-gray-700">{section.data}</p>}
          
          {section.type === 'experience' && (section.data as ExperienceEntry[]).slice(0, 3).map(exp => ( // Limit entries for one-page
            <div key={exp.id} className="mb-2">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-semibold text-gray-900">{exp.jobTitle}</h3>
                <p className="text-xxs text-gray-600">{exp.startDate} &ndash; {exp.endDate}</p>
              </div>
              <p className="text-xs italic text-gray-700">{exp.company}{exp.location && `, ${exp.location}`}</p>
              {(exp.description || []).length > 0 && (
                <ul className="text-xs text-gray-700">
                  {(exp.description || []).slice(0, 2).map((desc, i) => <li key={i}>{desc}</li>)} {/* Limit description points */}
                </ul>
              )}
            </div>
          ))}

          {section.type === 'education' && (section.data as EducationEntry[]).slice(0, 2).map(edu => ( // Limit entries
            <div key={edu.id} className="mb-2">
               <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-semibold text-gray-900">{edu.degree}</h3>
                 <p className="text-xxs text-gray-600">{edu.startDate} &ndash; {edu.endDate}</p>
              </div>
              <p className="text-xs italic text-gray-700">{edu.institution}{edu.location && `, ${edu.location}`}</p>
              {(edu.description || []).length > 0 && (
                <ul className="text-xs text-gray-700">
                  {(edu.description || []).slice(0, 1).map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
              )}
            </div>
          ))}
          
          {section.type === 'skills' && (
            <div className="text-xs text-gray-700 flex flex-wrap gap-x-2 gap-y-1">
              {(section.data as SkillEntry[]).slice(0, 10).map(skill => ( // Limit skills
                <span key={skill.id} className="bg-gray-100 px-1.5 py-0.5 rounded-sm">{skill.name}</span>
              ))}
            </div>
          )}
          
          {/* Custom section content is intentionally omitted from the main flow of OnePageExec for brevity. Its title appears in "Other Highlights". */}
        </section>
      ))}
      
      {otherSections.length > 0 && (
        <section className="mt-3 pt-2 border-t border-gray-300">
            <h2 className="section-title text-center text-xs font-semibold">OTHER HIGHLIGHTS</h2>
            <div className="text-xxs text-gray-600 text-center">
                {otherSections.map(s => s.title).join(' | ')}
                 {/* If a custom section exists and is in otherSections, its content could be briefly summarized here if desired,
                     but currently, only titles are shown for brevity.
                     Example: otherSections.find(s => s.type === 'custom')?.data?.content?.substring(0,50) + '...'
                 */}
            </div>
        </section>
      )}

    </div>
  );
}
