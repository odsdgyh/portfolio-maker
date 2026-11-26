import React from 'react';
import { ResumeData } from '@cv/shared';
import { getSectionTitle } from './i18n';

interface TemplateProps {
  data: ResumeData;
  format: 'desktop' | 'mobile';
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ data, format }) => {
  const { personal, contacts, experience, projects, education, skills, ai, design, language } = data;

  return (
    <div className="cv-template-classic bg-white text-stone-900 p-8 font-editorial max-w-[800px] mx-auto min-h-[1050px]">
      {/* Header */}
      <header className="text-center pb-5 mb-6 border-b-2" style={{ borderColor: 'var(--theme-accent)' }}>
        <h1 className="text-2xl font-bold tracking-tight text-stone-950 uppercase">{personal.fullName}</h1>
        <div className="text-sm font-semibold tracking-wider mt-1 text-stone-600 uppercase font-sans">
          {personal.position}
        </div>

        {/* Contact bar */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 mt-3 text-xs text-stone-600 font-sans">
          {personal.city && <span>{personal.city}</span>}
          {contacts.phone && <span>{contacts.phone}</span>}
          {contacts.email && <span>{contacts.email}</span>}
          {contacts.telegram && <span>{contacts.telegram}</span>}
          {contacts.linkedin && <span>linkedin.com</span>}
          {contacts.website && <span>portfolio</span>}
        </div>
      </header>

      {/* Summary */}
      {!design.hiddenSections.includes('summary') && ai.summary && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-800 border-b border-stone-300 pb-1 mb-2 font-sans">
            {getSectionTitle('summary', language)}
          </h2>
          <p className="text-xs leading-relaxed text-stone-800 text-justify">
            {ai.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {!design.hiddenSections.includes('experience') && !data.noExperience && experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-800 border-b border-stone-300 pb-1 mb-3 font-sans">
            {getSectionTitle('experience', language)}
          </h2>
          <div className="space-y-4">
            {experience.map(exp => (
              <div key={exp.id} className="text-xs">
                <div className="flex justify-between items-baseline font-sans">
                  <div>
                    <span className="font-bold text-stone-900">{exp.role}</span>
                    <span className="text-stone-600"> — {exp.company}</span>
                  </div>
                  <span className="text-stone-500 text-[11px] font-mono tabular-nums">
                    {exp.startDate} — {exp.endDate || getSectionTitle('present', language)}
                  </span>
                </div>
                {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 ? (
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-stone-700">
                    {exp.aiBullets.map((b, i) => (
                      <li key={i} className="leading-snug">{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-700 mt-1 leading-snug">{exp.rawDescription}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {!design.hiddenSections.includes('projects') && projects && projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-800 border-b border-stone-300 pb-1 mb-3 font-sans">
            {getSectionTitle('projects', language)}
          </h2>
          <div className="space-y-3">
            {projects.map(proj => (
              <div key={proj.id} className="text-xs">
                <div className="font-sans font-bold text-stone-900">{proj.name}</div>
                {proj.aiBullets && proj.aiBullets.length > 0 ? (
                  <ul className="list-disc list-outside ml-4 mt-0.5 space-y-0.5 text-stone-700">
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
        </section>
      )}

      {/* Education */}
      {!design.hiddenSections.includes('education') && education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-800 border-b border-stone-300 pb-1 mb-2 font-sans">
            {getSectionTitle('education', language)}
          </h2>
          <div className="space-y-2">
            {education.map(edu => (
              <div key={edu.id} className="text-xs flex justify-between font-sans">
                <div>
                  <span className="font-bold text-stone-900">{edu.institution}</span>
                  <div className="text-stone-600">{edu.specialty}</div>
                </div>
                <span className="text-stone-500 font-mono text-[11px]">{edu.graduationYear}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {!design.hiddenSections.includes('skills') && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-800 border-b border-stone-300 pb-1 mb-2 font-sans">
            {getSectionTitle('skills', language)}
          </h2>
          <div className="text-xs font-sans text-stone-800 leading-relaxed">
            {skills.hard.length > 0 && (
              <div>
                <span className="font-semibold text-stone-900">Ключевые технологии: </span>
                {skills.hard.map(s => s.name).join(' · ')}
              </div>
            )}
            {skills.soft.length > 0 && (
              <div className="mt-1">
                <span className="font-semibold text-stone-900">Профессиональные навыки: </span>
                {skills.soft.join(' · ')}
              </div>
            )}
            {skills.languages && skills.languages.length > 0 && (
              <div className="mt-1">
                <span className="font-semibold text-stone-900">Языки: </span>
                {skills.languages.map(l => `${l.name} (${l.level})`).join(', ')}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
