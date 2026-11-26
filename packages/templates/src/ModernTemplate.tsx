import React from 'react';
import { ResumeData } from '@cv/shared';
import { getSectionTitle } from './i18n';

interface TemplateProps {
  data: ResumeData;
  format: 'desktop' | 'mobile';
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data, format }) => {
  const { personal, contacts, experience, projects, education, skills, ai, design, language } = data;
  const isMobile = format === 'mobile';

  const renderSummary = () => {
    if (design.hiddenSections.includes('summary') || !ai.summary) return null;
    return (
      <section className="cv-section mb-6">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: 'var(--theme-accent)' }}>
          {getSectionTitle('summary', language)}
        </h2>
        <p className="text-sm leading-relaxed text-stone-800 font-editorial" style={{ fontStyle: 'normal' }}>
          {ai.summary}
        </p>
      </section>
    );
  };

  const renderStrengths = () => {
    if (design.hiddenSections.includes('strengths') || !ai.strengths || ai.strengths.length === 0) return null;
    return (
      <section className="cv-section mb-6">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: 'var(--theme-accent)' }}>
          {getSectionTitle('strengths', language)}
        </h2>
        <div className="space-y-2">
          {ai.strengths.map((item, idx) => (
            <div key={idx} className="text-xs border-l-2 pl-2.5 py-0.5" style={{ borderColor: 'var(--theme-accent)' }}>
              <span className="font-semibold text-stone-900 block">{item.title}</span>
              <span className="text-stone-600 block">{item.evidence}</span>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderExperience = () => {
    if (design.hiddenSections.includes('experience') || data.noExperience || experience.length === 0) return null;
    return (
      <section className="cv-section mb-6">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-3 border-b pb-1" style={{ color: 'var(--theme-accent)', borderColor: 'var(--theme-rule)' }}>
          {getSectionTitle('experience', language)}
        </h2>
        <div className="space-y-4">
          {experience.map(exp => (
            <div key={exp.id} className="text-xs break-inside-avoid">
              <div className="flex justify-between items-baseline mb-1">
                <div>
                  <h3 className="text-sm font-semibold text-stone-900">{exp.role}</h3>
                  <div className="text-stone-700 font-medium">{exp.company}</div>
                </div>
                <div className="text-stone-500 text-[11px] font-mono tabular-nums text-right whitespace-nowrap ml-2">
                  {exp.startDate} — {exp.endDate || getSectionTitle('present', language)}
                </div>
              </div>

              {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 ? (
                <ul className="list-disc list-outside ml-4 space-y-1 text-stone-700 mt-1.5">
                  {exp.aiBullets.map((bullet, idx) => (
                    <li key={idx} className="leading-snug">{bullet}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-stone-700 whitespace-pre-line mt-1 leading-snug">{exp.rawDescription}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderProjects = () => {
    if (design.hiddenSections.includes('projects') || !projects || projects.length === 0) return null;
    return (
      <section className="cv-section mb-6">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-3 border-b pb-1" style={{ color: 'var(--theme-accent)', borderColor: 'var(--theme-rule)' }}>
          {getSectionTitle('projects', language)}
        </h2>
        <div className="space-y-3">
          {projects.map(proj => (
            <div key={proj.id} className="text-xs break-inside-avoid">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-stone-900">{proj.name}</span>
                {proj.link && (
                  <span className="text-[11px] underline font-mono text-stone-500 truncate max-w-[200px]">
                    {proj.link.replace(/^https?:\/\//, '')}
                  </span>
                )}
              </div>
              {proj.aiBullets && proj.aiBullets.length > 0 ? (
                <ul className="list-disc list-outside ml-4 space-y-0.5 text-stone-700 mt-1">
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
    );
  };

  const renderEducation = () => {
    if (design.hiddenSections.includes('education') || education.length === 0) return null;
    return (
      <section className="cv-section mb-6">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-2 border-b pb-1" style={{ color: 'var(--theme-accent)', borderColor: 'var(--theme-rule)' }}>
          {getSectionTitle('education', language)}
        </h2>
        <div className="space-y-2.5">
          {education.map(edu => (
            <div key={edu.id} className="text-xs break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <span className="font-semibold text-stone-900">{edu.institution}</span>
                <span className="text-stone-500 font-mono text-[11px]">{edu.graduationYear}</span>
              </div>
              <div className="text-stone-600">{edu.specialty}</div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderSkills = () => {
    if (design.hiddenSections.includes('skills')) return null;
    const hasHard = skills.hard && skills.hard.length > 0;
    const hasSoft = skills.soft && skills.soft.length > 0;
    if (!hasHard && !hasSoft) return null;

    return (
      <section className="cv-section mb-5">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-2 border-b pb-1" style={{ color: 'var(--theme-accent)', borderColor: 'var(--theme-rule)' }}>
          {getSectionTitle('skills', language)}
        </h2>
        {hasHard && (
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {skills.hard.map((skill, idx) => (
              <span
                key={idx}
                className="text-[11px] px-2 py-0.5 rounded-full border border-stone-200 bg-stone-50 text-stone-800 font-mono"
              >
                {skill.name}
              </span>
            ))}
          </div>
        )}
        {hasSoft && (
          <div className="mt-2 text-xs space-y-1 text-stone-700">
            {skills.soft.map((s, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-stone-400"></span>
                <span>{s}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  const renderLanguages = () => {
    if (design.hiddenSections.includes('languages') || !skills.languages || skills.languages.length === 0) return null;
    return (
      <section className="cv-section mb-5">
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-2 border-b pb-1" style={{ color: 'var(--theme-accent)', borderColor: 'var(--theme-rule)' }}>
          {getSectionTitle('languages', language)}
        </h2>
        <div className="space-y-1 text-xs">
          {skills.languages.map((l, i) => (
            <div key={i} className="flex justify-between text-stone-700">
              <span className="font-medium">{l.name}</span>
              <span className="text-stone-500 font-mono text-[11px] uppercase">{l.level}</span>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderContactsList = () => (
    <div className="space-y-1.5 text-xs text-stone-700">
      {contacts.phone && (
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">T:</span>
          <a href={`tel:${contacts.phone}`} className="hover:underline">{contacts.phone}</a>
        </div>
      )}
      {contacts.email && (
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">E:</span>
          <a href={`mailto:${contacts.email}`} className="hover:underline truncate max-w-[200px]">{contacts.email}</a>
        </div>
      )}
      {contacts.telegram && (
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">TG:</span>
          <span>{contacts.telegram}</span>
        </div>
      )}
      {contacts.linkedin && (
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">IN:</span>
          <a href={contacts.linkedin} target="_blank" rel="noreferrer" className="hover:underline truncate max-w-[180px]">
            {contacts.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}
          </a>
        </div>
      )}
      {contacts.website && (
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">W:</span>
          <a href={contacts.website} target="_blank" rel="noreferrer" className="hover:underline truncate max-w-[180px]">
            {contacts.website.replace(/^https?:\/\//, '')}
          </a>
        </div>
      )}
      {personal.city && (
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">L:</span>
          <span>{personal.city}</span>
        </div>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <div className="cv-template-modern p-6 bg-white text-stone-900 font-sans max-w-[420px] mx-auto">
        <header className="mb-5 pb-4 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-3">
            {personal.photoUrl && (
              <img
                src={personal.photoUrl}
                alt={personal.fullName}
                className="w-16 h-16 rounded-full object-cover border border-stone-200"
              />
            )}
            <div>
              <h1 className="text-xl font-bold font-editorial tracking-tight">{personal.fullName}</h1>
              <div className="text-sm font-medium" style={{ color: 'var(--theme-accent)' }}>
                {personal.position}
              </div>
            </div>
          </div>
          <div className="bg-stone-50 p-3 rounded-sm border border-stone-100">
            {renderContactsList()}
          </div>
        </header>

        {renderSummary()}
        {renderStrengths()}
        {renderExperience()}
        {renderProjects()}
        {renderSkills()}
        {renderEducation()}
        {renderLanguages()}
      </div>
    );
  }

  return (
    <div className="cv-template-modern bg-white text-stone-900 font-sans h-full flex flex-row min-h-[1050px]">
      {/* Sidebar 32% */}
      <aside className="w-[32%] bg-[#FAF8F5] p-7 border-r border-[#E7E2DA] flex flex-col justify-between">
        <div>
          {personal.photoUrl && (
            <div className="mb-6 flex justify-center">
              <img
                src={personal.photoUrl}
                alt={personal.fullName}
                className="w-28 h-28 rounded-full object-cover border-2 border-white shadow-sm"
              />
            </div>
          )}

          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-widest font-semibold mb-2.5 text-stone-500">
              {getSectionTitle('contacts', language)}
            </h2>
            {renderContactsList()}
          </div>

          {renderSkills()}
          {renderLanguages()}
        </div>

        <div className="pt-4 border-t border-stone-200 text-[10px] text-stone-400 font-mono">
          {personal.birthDate && !personal.hideBirthDate && (
            <div>Рожд.: {personal.birthDate}</div>
          )}
        </div>
      </aside>

      {/* Main Column 68% */}
      <main className="w-[68%] p-8 flex flex-col">
        <header className="mb-6 pb-4 border-b border-stone-200">
          <h1 className="text-2xl font-bold font-editorial text-stone-950 tracking-tight leading-tight">
            {personal.fullName}
          </h1>
          <div className="text-sm font-semibold tracking-wide mt-1" style={{ color: 'var(--theme-accent)' }}>
            {personal.position}
          </div>
        </header>

        <div className="space-y-1 flex-1">
          {renderSummary()}
          {renderStrengths()}
          {renderExperience()}
          {renderProjects()}
          {renderEducation()}
        </div>
      </main>
    </div>
  );
};
