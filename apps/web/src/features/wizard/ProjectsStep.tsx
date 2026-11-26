import React from 'react';
import { useResumeStore } from '../../store/resume';
import { Plus, Trash2, ExternalLink, FolderGit2 } from 'lucide-react';

export const ProjectsStep: React.FC = () => {
  const { data, addProject, updateProject, removeProject } = useResumeStore();
  const projects = data.projects || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
            Проекты и портфолио
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Ключевые продукты, открытый исходный код, стартапы и кейсы для веб-страницы портфолио и резюме.
          </p>
        </div>

        <button
          onClick={addProject}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 cursor-pointer"
        >
          <Plus size={14} />
          <span>Добавить проект</span>
        </button>
      </div>

      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-4 space-y-4">
        {projects.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-stone-200 dark:border-stone-800 rounded-xs">
            <FolderGit2 size={24} className="mx-auto text-stone-400 mb-2" />
            <p className="text-xs text-stone-500 mb-3">Проектов пока нет. Добавьте свои лучшие кейсы и разработки.</p>
            <button
              onClick={addProject}
              className="px-3 py-1.5 text-xs bg-[#C05638] text-white rounded-xs cursor-pointer hover:bg-[#9E422A]"
            >
              Добавить первый проект
            </button>
          </div>
        ) : (
          projects.map((proj) => (
            <div
              key={proj.id}
              className="border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs bg-white dark:bg-[#1E1C19] p-4 space-y-3 relative shadow-xs"
            >
              <button
                onClick={() => removeProject(proj.id)}
                className="absolute top-3 right-3 p-1 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                title="Удалить проект"
              >
                <Trash2 size={14} />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Название проекта <span className="text-[#C05638]">*</span>
                  </label>
                  <input
                    type="text"
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                    placeholder="Например, Design System Kit или E-commerce Platform"
                    className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Ссылка на проект / GitHub / Демо
                  </label>
                  <div className="relative">
                    <input
                      type="url"
                      value={proj.link || ''}
                      onChange={(e) => updateProject(proj.id, { link: e.target.value })}
                      placeholder="https://github.com/username/project"
                      className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 font-mono focus:outline-none focus:border-[#C05638] pr-7"
                    />
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="absolute right-2 top-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                        title="Открыть ссылку"
                      >
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Описание, стек и роль в разработке
                </label>
                <textarea
                  rows={3}
                  value={proj.rawDescription}
                  onChange={(e) => updateProject(proj.id, { rawDescription: e.target.value })}
                  placeholder="Опишите решаемую задачу, архитектурные решения, использованные технологии (React, Go, Docker) и результаты..."
                  className="w-full p-2.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638] leading-relaxed"
                />
              </div>

              {/* Bullets / Highlights */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[11px] font-mono text-stone-500 uppercase tracking-wider">
                    Ключевые достижения проекта (для карточек портфолио)
                  </span>
                  <button
                    onClick={() => {
                      const bullets = [...(proj.aiBullets || []), ''];
                      updateProject(proj.id, { aiBullets: bullets });
                    }}
                    className="text-[11px] text-[#C05638] hover:underline cursor-pointer"
                  >
                    + Добавить пункт
                  </button>
                </div>

                <div className="space-y-1.5">
                  {(proj.aiBullets || []).map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2">
                      <span className="text-[#C05638] font-bold text-xs select-none">•</span>
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) => {
                          const bullets = [...(proj.aiBullets || [])];
                          bullets[bIdx] = e.target.value;
                          updateProject(proj.id, { aiBullets: bullets });
                        }}
                        placeholder="Например, Оптимизировал размер бандла на 30% или Спроектировал API"
                        className="flex-1 px-2.5 py-1 rounded-xs border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                      />
                      <button
                        onClick={() => {
                          const bullets = (proj.aiBullets || []).filter((_, i) => i !== bIdx);
                          updateProject(proj.id, { aiBullets: bullets });
                        }}
                        className="text-stone-400 hover:text-red-500 cursor-pointer p-1"
                        title="Удалить пункт"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
