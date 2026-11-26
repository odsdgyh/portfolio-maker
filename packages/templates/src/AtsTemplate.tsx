import React from 'react';
import { ResumeData } from '@cv/shared';
import { getSectionTitle } from './i18n';

interface TemplateProps {
  data: ResumeData;
  format: 'desktop' | 'mobile';
}

export const AtsTemplate: React.FC<TemplateProps> = ({ data, format }) => {
  const { personal, contacts, experience, projects, education, skills, ai, design, language } = data;

  return (
    <div className="cv-template-ats bg-white text-black p-8 font-sans max-w-[800px] mx-auto min-h-[1050px] leading-normal text-xs">
      {/* Header */}
      <header className="mb-5 pb-3 border-b border-black">
        <h1 className="text-xl font-bold uppercase tracking-wider">{personal.fullName}</h1>
        <div className="font-semibold text-sm mt-0.5">{personal.position}</div>
        <div className="mt-1 text-xs">
          {[personal.city, contacts.phone, contacts.email, contacts.telegram, contacts.linkedin]
            .filter(Boolean)
            .join(' | ')}
        </div>
      </header>

      {/* Summary */}
      {!design.hiddenSections.includes('summary') && ai.summary && (
        <section className="mb-4">
          <h2 className="font-bold text-xs uppercase border-b border-gray-400 pb-0.5 mb-1.5">
            {getSectionTitle('summary', language)}
          </h2>
          <p className="text-gray-900 leading-relaxed">{ai.summary}</p>
        </section>
      )}

      {/* Experience */}
      {!design.hiddenSections.includes('experience') && !data.noExperience && experience.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold text-xs uppercase border-b border-gray-400 pb-0.5 mb-2">
            {getSectionTitle('experience', language)}
          </h2>
          <div className="space-y-3">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold">
                  <span>{exp.company} — {exp.role}</span>
                  <span>{exp.startDate} – {exp.endDate || getSectionTitle('present', language)}</span>
                </div>
                {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5 text-gray-800 mt-1">
                    {exp.aiBullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-0.5 text-gray-800">{exp.rawDescription}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {!design.hiddenSections.includes('projects') && projects && projects.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold text-xs uppercase border-b border-gray-400 pb-0.5 mb-2">
            {getSectionTitle('projects', language)}
          </h2>
          <div className="space-y-2">
            {projects.map(proj => (
              <div key={proj.id}>
                <div className="font-bold">{proj.name} {proj.link && `(${proj.link})`}</div>
                {proj.aiBullets && proj.aiBullets.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5 text-gray-800 mt-0.5">
                    {proj.aiBullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-800">{proj.rawDescription}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {!design.hiddenSections.includes('education') && education.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold text-xs uppercase border-b border-gray-400 pb-0.5 mb-1.5">
            {getSectionTitle('education', language)}
          </h2>
          <div className="space-y-1.5">
            {education.map(edu => (
              <div key={edu.id} className="flex justify-between">
                <span><strong>{edu.institution}</strong>, {edu.specialty}</span>
                <span>{edu.graduationYear}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {!design.hiddenSections.includes('skills') && (
        <section className="mb-4">
          <h2 className="font-bold text-xs uppercase border-b border-gray-400 pb-0.5 mb-1.5">
            {getSectionTitle('skills', language)}
          </h2>
          <div className="space-y-1">
            {skills.hard.length > 0 && (
              <div><strong>Technical Skills:</strong> {skills.hard.map(s => s.name).join(', ')}</div>
            )}
            {skills.soft.length > 0 && (
              <div><strong>Core Competencies:</strong> {skills.soft.join(', ')}</div>
            )}
            {skills.languages && skills.languages.length > 0 && (
              <div><strong>Languages:</strong> {skills.languages.map(l => `${l.name} (${l.level})`).join(', ')}</div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
