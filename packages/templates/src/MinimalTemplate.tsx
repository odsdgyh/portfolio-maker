import React from 'react';
import { ResumeData } from '@cv/shared';
import { getSectionTitle } from './i18n';

interface TemplateProps {
  data: ResumeData;
  format: 'desktop' | 'mobile';
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data, format }) => {
  const { personal, contacts, experience, projects, education, skills, ai, design, language } = data;
  const isMobile = format === 'mobile';

  return (
    <div className="cv-template-minimal bg-white text-stone-900 p-8 font-sans max-w-[800px] mx-auto min-h-[1050px]">
      {/* Header */}
      <header className="mb-8 pb-4 border-b border-stone-200">
        <h1 className="text-2xl font-bold font-editorial text-stone-950">{personal.fullName}</h1>
        <div className="text-sm font-medium mt-0.5" style={{ color: 'var(--theme-accent)' }}>
          {personal.position}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-stone-500 font-mono">
          {personal.city && <span>{personal.city}</span>}
          {contacts.phone && <span>{contacts.phone}</span>}
          {contacts.email && <span>{contacts.email}</span>}
          {contacts.telegram && <span>{contacts.telegram}</span>}
        </div>
      </header>

      {/* Grid rows: 25% section title, 75% content */}
      <div className="space-y-6">
        {/* Summary */}
        {!design.hiddenSections.includes('summary') && ai.summary && (
          <div className={isMobile ? 'space-y-1' : 'grid grid-cols-4 gap-4'}>
            <div className="text-xs uppercase tracking-wider font-semibold text-stone-400">
              {getSectionTitle('summary', language)}
            </div>
            <div className={isMobile ? 'text-xs text-stone-800' : 'col-span-3 text-xs text-stone-800 leading-relaxed font-editorial'}>
              {ai.summary}
            </div>
          </div>
        )}

        {/* Experience */}
        {!design.hiddenSections.includes('experience') && !data.noExperience && experience.length > 0 && (
          <div className={isMobile ? 'space-y-2' : 'grid grid-cols-4 gap-4'}>
            <div className="text-xs uppercase tracking-wider font-semibold text-stone-400">
              {getSectionTitle('experience', language)}
            </div>
            <div className={isMobile ? 'space-y-4' : 'col-span-3 space-y-4'}>
              {experience.map(exp => (
                <div key={exp.id} className="text-xs">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="font-semibold text-stone-900">{exp.role} · {exp.company}</span>
                    <span className="text-[11px] font-mono text-stone-500">{exp.startDate} — {exp.endDate || getSectionTitle('present', language)}</span>
                  </div>
                  {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 ? (
                    <ul className="list-disc list-outside ml-3.5 space-y-1 text-stone-700 mt-1">
                      {exp.aiBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-stone-700 mt-1">{exp.rawDescription}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {!design.hiddenSections.includes('projects') && projects && projects.length > 0 && (
          <div className={isMobile ? 'space-y-2' : 'grid grid-cols-4 gap-4'}>
            <div className="text-xs uppercase tracking-wider font-semibold text-stone-400">
              {getSectionTitle('projects', language)}
            </div>
            <div className={isMobile ? 'space-y-3' : 'col-span-3 space-y-3'}>
              {projects.map(proj => (
                <div key={proj.id} className="text-xs">
                  <div className="font-semibold text-stone-900">{proj.name}</div>
                  {proj.aiBullets && proj.aiBullets.length > 0 ? (
                    <ul className="list-disc list-outside ml-3.5 space-y-0.5 text-stone-700 mt-0.5">
                      {proj.aiBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-stone-700 mt-0.5">{proj.rawDescription}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {!design.hiddenSections.includes('education') && education.length > 0 && (
          <div className={isMobile ? 'space-y-2' : 'grid grid-cols-4 gap-4'}>
            <div className="text-xs uppercase tracking-wider font-semibold text-stone-400">
              {getSectionTitle('education', language)}
            </div>
            <div className={isMobile ? 'space-y-2' : 'col-span-3 space-y-2'}>
              {education.map(edu => (
                <div key={edu.id} className="text-xs flex justify-between">
                  <div>
                    <span className="font-semibold text-stone-900">{edu.institution}</span>
                    <div className="text-stone-600">{edu.specialty}</div>
                  </div>
                  <span className="text-stone-500 font-mono text-[11px]">{edu.graduationYear}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {!design.hiddenSections.includes('skills') && (
          <div className={isMobile ? 'space-y-2' : 'grid grid-cols-4 gap-4'}>
            <div className="text-xs uppercase tracking-wider font-semibold text-stone-400">
              {getSectionTitle('skills', language)}
            </div>
            <div className={isMobile ? 'space-y-1.5' : 'col-span-3 space-y-1.5'}>
              <div className="flex flex-wrap gap-1.5">
                {skills.hard.map((s, i) => (
                  <span key={i} className="text-[11px] px-2 py-0.5 border border-stone-200 rounded-sm font-mono text-stone-800">
                    {s.name}
                  </span>
                ))}
              </div>
              {skills.soft.length > 0 && (
                <div className="text-xs text-stone-600 pt-1">
                  {skills.soft.join(' · ')}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
