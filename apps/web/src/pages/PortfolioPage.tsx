import React from 'react';
import { useResumeStore } from '../store/resume';
import { downloadStandalonePortfolio } from '../lib/htmlExport';
import { exportResumeAsPrintPdf } from '../lib/pdfExport';
import {
  ArrowLeft,
  Download,
  Code,
  ExternalLink,
  MapPin,
  Mail,
  Send,
  Linkedin,
  Globe,
  Sun,
  Moon,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface PortfolioPageProps {
  onBackToEditor: () => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onBackToEditor }) => {
  const { data, themeMode, toggleTheme } = useResumeStore();
  const { personal, contacts, experience, projects, education, skills, ai, design } = data;

  const accentColor = design?.customAccent || '#C05638';

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#161412] text-[#1C1917] dark:text-[#F5F2ED] transition-colors selection:bg-[#F9ECE8]">
      {/* Fixed Sticky Navigation */}
      <nav className="sticky top-0 z-40 h-14 border-b border-[#E7E2DA] dark:border-[#332F2B] bg-[#FAF8F5]/90 dark:bg-[#161412]/90 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToEditor}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-200/50 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            title="Вернуться в конструктор"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Редактор</span>
          </button>

          <span className="font-editorial text-sm font-semibold tracking-tight text-stone-900 dark:text-stone-100 hidden md:inline">
            {personal.fullName || 'Портфолио'}
          </span>
        </div>

        {/* Section Anchors */}
        <div className="hidden lg:flex items-center gap-6 text-xs text-stone-600 dark:text-stone-400">
          <a href="#about" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
            Обо мне
          </a>
          {projects && projects.length > 0 && (
            <a href="#projects" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
              Проекты
            </a>
          )}
          {experience && experience.length > 0 && (
            <a href="#experience" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
              Опыт
            </a>
          )}
          <a href="#stack" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
            Стек
          </a>
          <a href="#contact" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
            Контакты
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Download Standalone HTML */}
          <button
            onClick={() => downloadStandalonePortfolio(data)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-[#C05638] text-[#C05638] hover:bg-[#F9ECE8] dark:hover:bg-[#2C1A15] transition-colors cursor-pointer"
            title="Скачать портфолио как независимый HTML-сайт"
          >
            <Code size={13} />
            <span className="hidden sm:inline">Экспорт HTML</span>
          </button>

          {/* Download PDF */}
          <button
            onClick={exportResumeAsPrintPdf}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold bg-[#C05638] hover:bg-[#9E422A] text-white transition-colors cursor-pointer"
            title="Скачать печатную версию PDF"
          >
            <Download size={13} />
            <span className="hidden sm:inline">PDF резюме</span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
            title="Сменить тему"
          >
            {themeMode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 sm:py-16 space-y-20">
        {/* HERO SECTION */}
        <section id="about" className="space-y-6 pt-4">
          <div className="flex flex-col-reverse sm:flex-row justify-between items-start gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-emerald-600/30 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span>Открыт к предложениям</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-[1.12]">
                {personal.fullName || 'Имя Фамилия'}
              </h1>

              <div className="text-lg font-medium text-stone-600 dark:text-stone-300 font-editorial">
                {personal.position || 'Специализация'}
              </div>

              {personal.city && (
                <div className="flex items-center gap-1.5 text-xs text-stone-500 font-mono">
                  <MapPin size={13} />
                  <span>{personal.city}</span>
                </div>
              )}

              {ai.summary && (
                <p className="font-editorial text-base sm:text-lg leading-relaxed text-stone-700 dark:text-stone-300 pt-2 border-t border-[#E7E2DA] dark:border-[#332F2B]">
                  {ai.summary}
                </p>
              )}

              {/* Contact Links Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                {contacts.telegram && (
                  <a
                    href={`https://t.me/${contacts.telegram.replace('@', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
                  >
                    <Send size={13} />
                    <span>Telegram</span>
                  </a>
                )}
                {contacts.email && (
                  <a
                    href={`mailto:${contacts.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
                  >
                    <Mail size={13} />
                    <span>{contacts.email}</span>
                  </a>
                )}
                {contacts.linkedin && (
                  <a
                    href={contacts.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
                  >
                    <Linkedin size={13} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {contacts.website && (
                  <a
                    href={contacts.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
                  >
                    <Globe size={13} />
                    <span>Сайт / GitHub</span>
                  </a>
                )}
              </div>
            </div>

            {/* Photo Avatar if present */}
            {personal.photoUrl && (
              <div className="shrink-0">
                <img
                  src={personal.photoUrl}
                  alt={personal.fullName}
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-xs object-cover border-2 border-stone-200 dark:border-stone-800 shadow-md"
                />
              </div>
            )}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && (
          <section id="projects" className="space-y-6 pt-6 border-t border-[#E7E2DA] dark:border-[#332F2B]">
            <div className="flex justify-between items-baseline">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-stone-950 dark:text-stone-50">
                Проекты и кейсы
              </h2>
              <span className="font-mono text-xs text-stone-400">
                {projects.length} {projects.length === 1 ? 'проект' : 'проектов'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-6 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#1E1C19] flex flex-col justify-between space-y-4 hover:border-stone-400 dark:hover:border-stone-600 transition-all shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-editorial text-lg font-bold text-stone-900 dark:text-stone-100">
                        {proj.name}
                      </h3>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#C05638] hover:underline shrink-0 p-1"
                          title="Перейти к проекту"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>

                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                      {proj.rawDescription}
                    </p>

                    {proj.aiBullets && proj.aiBullets.length > 0 && (
                      <ul className="text-xs space-y-1 text-stone-700 dark:text-stone-300 list-disc list-inside pt-1">
                        {proj.aiBullets.map((bullet, idx) => (
                          <li key={idx} className="leading-snug">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {proj.link && (
                    <div className="pt-2 border-t border-stone-100 dark:border-stone-800/80">
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-mono text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 truncate block"
                      >
                        {proj.link.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* WORK EXPERIENCE SECTION */}
        {experience && experience.length > 0 && (
          <section id="experience" className="space-y-6 pt-6 border-t border-[#E7E2DA] dark:border-[#332F2B]">
            <div className="flex justify-between items-baseline">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-stone-950 dark:text-stone-50">
                Опыт работы
              </h2>
              <span className="font-mono text-xs text-stone-400">Хронология</span>
            </div>

            <div className="space-y-8 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E7E2DA] dark:before:bg-[#332F2B]">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-8 space-y-2">
                  {/* Timeline dot */}
                  <div className="absolute left-[3px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#C05638] ring-4 ring-[#FAF8F5] dark:ring-[#161412]"></div>

                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div>
                      <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-medium text-stone-600 dark:text-stone-400 font-editorial">
                        {exp.company}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-stone-400 tabular-nums">
                      {exp.startDate} — {exp.endDate || 'по наст. время'}
                    </div>
                  </div>

                  {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 ? (
                    <ul className="text-xs text-stone-600 dark:text-stone-300 space-y-1.5 list-disc list-outside ml-4 pt-1">
                      {exp.aiBullets.map((b, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed whitespace-pre-line">
                      {exp.rawDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TECH STACK & SKILLS */}
        <section id="stack" className="space-y-6 pt-6 border-t border-[#E7E2DA] dark:border-[#332F2B]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-stone-950 dark:text-stone-50">
            Технологический стек и навыки
          </h2>

          <div className="space-y-4">
            {skills.hard && skills.hard.length > 0 && (
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 block mb-2">
                  Технические навыки:
                </span>
                <div className="flex flex-wrap gap-2">
                  {skills.hard.map((s) => (
                    <span
                      key={s.name}
                      className="px-3 py-1 rounded-full text-xs font-mono border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1C19] text-stone-800 dark:text-stone-200 shadow-2xs"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {skills.soft && skills.soft.length > 0 && (
              <div className="pt-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 block mb-2">
                  Профессиональные качества:
                </span>
                <div className="flex flex-wrap gap-2">
                  {skills.soft.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full text-xs border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1C19] text-stone-800 dark:text-stone-200 shadow-2xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {skills.languages && skills.languages.length > 0 && (
              <div className="pt-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 block mb-2">
                  Языки:
                </span>
                <div className="flex flex-wrap gap-2">
                  {skills.languages.map((l) => (
                    <span
                      key={l.name}
                      className="px-3 py-1 rounded-xs text-xs font-mono border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1C19] text-stone-800 dark:text-stone-200"
                    >
                      {l.name} <span className="opacity-50 font-normal">({l.level})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* EDUCATION */}
        {education && education.length > 0 && (
          <section className="space-y-6 pt-6 border-t border-[#E7E2DA] dark:border-[#332F2B]">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-stone-950 dark:text-stone-50">
              Образование
            </h2>

            <div className="space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#1E1C19] flex justify-between items-baseline gap-4"
                >
                  <div>
                    <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100">
                      {edu.institution}
                    </h3>
                    <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                      {edu.specialty}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-stone-400 shrink-0">
                    {edu.graduationYear}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT / CALL TO ACTION */}
        <section id="contact" className="pt-6 border-t border-[#E7E2DA] dark:border-[#332F2B]">
          <div className="p-8 sm:p-12 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#1E1C19] text-center space-y-4 shadow-sm">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50">
              Давайте обсудим задачи и сотрудничество
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-lg mx-auto font-editorial leading-relaxed">
              Открыт к предложениям о работе, сложным инженерным проектам и консалтингу.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
              {contacts.telegram && (
                <a
                  href={`https://t.me/${contacts.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xs text-xs font-semibold bg-[#C05638] hover:bg-[#9E422A] text-white shadow-xs transition-colors"
                >
                  <Send size={14} />
                  <span>Написать в Telegram</span>
                </a>
              )}

              {contacts.email && (
                <a
                  href={`mailto:${contacts.email}`}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xs text-xs font-semibold border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                >
                  <Mail size={14} />
                  <span>{contacts.email}</span>
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E2DA] dark:border-[#332F2B] py-8 text-center text-xs text-stone-400 font-mono">
        <div>{personal.fullName} · {personal.position}</div>
        <div className="mt-1 text-[11px] opacity-70">
          Собрано в CV Builder · Экспорт доступен в PDF и автономный HTML
        </div>
      </footer>
    </div>
  );
};
