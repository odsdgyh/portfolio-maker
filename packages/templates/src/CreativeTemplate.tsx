import React from 'react';
import { ResumeData } from '@cv/shared';
import { getSectionTitle } from './i18n';

interface TemplateProps {
  data: ResumeData;
  format: 'desktop' | 'mobile';
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ data, format }) => {
  const { personal, contacts, experience, projects, education, skills, ai, design, language } = data;

  return (
    <div className="cv-template-creative bg-white text-stone-900 font-sans max-w-[800px] mx-auto min-h-[1050px]">
      {/* Banner Header */}
      <header className="p-8 text-white" style={{ backgroundColor: 'var(--theme-accent)' }}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold font-editorial tracking-tight">{personal.fullName}</h1>
            <div className="text-base font-medium opacity-90 mt-1">{personal.position}</div>
          </div>
          {personal.photoUrl && (
            <img
              src={personal.photoUrl}
              alt={personal.fullName}
              className="w-20 h-20 rounded-md object-cover border-2 border-white shadow-md"
            />
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-xs opacity-85 font-mono">
          {personal.city && <span>{personal.city}</span>}
          {contacts.phone && <span>{contacts.phone}</span>}
          {contacts.email && <span>{contacts.email}</span>}
          {contacts.telegram && <span>{contacts.telegram}</span>}
          {contacts.linkedin && <span>linkedin</span>}
        </div>
      </header>

      <div className="p-8 space-y-6">
        {/* Summary */}
        {!design.hiddenSections.includes('summary') && ai.summary && (
          <section>
            <h2 className="text-xs uppercase tracking-widest font-bold mb-2 text-stone-800">
              {getSectionTitle('summary', language)}
            </h2>
            <p className="text-xs text-stone-800 leading-relaxed font-editorial">
              {ai.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {!design.hiddenSections.includes('experience') && !data.noExperience && experience.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest font-bold mb-3 pb-1 border-b text-stone-800" style={{ borderColor: 'var(--theme-rule)' }}>
              {getSectionTitle('experience', language)}
            </h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id} className="text-xs">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-stone-900">{exp.role} · <span className="font-normal text-stone-700">{exp.company}</span></span>
                    <span className="text-[11px] font-mono text-stone-500">{exp.startDate} — {exp.endDate || getSectionTitle('present', language)}</span>
                  </div>
                  {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 ? (
                    <ul className="list-disc list-outside ml-4 space-y-1 text-stone-700">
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
          </section>
        )}

        {/* Education & Skills 2 cols */}
        <div className="grid grid-cols-2 gap-6">
          {!design.hiddenSections.includes('education') && education.length > 0 && (
            <section>
              <h2 className="text-xs uppercase tracking-widest font-bold mb-2 pb-1 border-b text-stone-800" style={{ borderColor: 'var(--theme-rule)' }}>
                {getSectionTitle('education', language)}
              </h2>
              <div className="space-y-2 text-xs">
                {education.map(edu => (
                  <div key={edu.id}>
                    <div className="font-bold text-stone-900">{edu.institution}</div>
                    <div className="text-stone-600">{edu.specialty} ({edu.graduationYear})</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {!design.hiddenSections.includes('skills') && (
            <section>
              <h2 className="text-xs uppercase tracking-widest font-bold mb-2 pb-1 border-b text-stone-800" style={{ borderColor: 'var(--theme-rule)' }}>
                {getSectionTitle('skills', language)}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.hard.map((s, i) => (
                  <span key={i} className="text-[11px] px-2 py-0.5 rounded-sm bg-stone-100 font-mono text-stone-800">
                    {s.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
