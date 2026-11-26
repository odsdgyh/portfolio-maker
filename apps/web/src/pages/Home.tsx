import React from 'react';
import { useResumeStore } from '../store/resume';
import { ArrowRight, Globe, FileCheck, ShieldCheck, Layers, Code } from 'lucide-react';

interface HomeProps {
  onStartEditing: () => void;
  onViewPortfolio?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStartEditing, onViewPortfolio }) => {
  const { data } = useResumeStore();

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#1A1816] text-[#1C1917] dark:text-[#F5F2ED] transition-colors">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial message */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-stone-700 dark:text-stone-300 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C05638]"></span>
              <span>Без нейрослопа · Без регистрации</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-[1.15]">
              Резюме, которое говорит на языке измеримых результатов.
            </h1>

            <p className="text-base text-stone-600 dark:text-stone-400 font-editorial leading-relaxed max-w-xl">
              Напишите о своём опыте своими словами. Встроенный редактор переведёт процессные описания в достижения с глаголами действия, а вы решите, что войдёт в итоговый документ.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onStartEditing}
                className="flex items-center gap-2 px-6 py-3 rounded-xs text-sm font-semibold bg-[#C05638] hover:bg-[#9E422A] text-white shadow-xs transition-all cursor-pointer"
              >
                <span>Создать резюме</span>
                <ArrowRight size={16} />
              </button>

              {onViewPortfolio && (
                <button
                  onClick={onViewPortfolio}
                  className="flex items-center gap-2 px-5 py-3 rounded-xs text-sm font-medium border border-stone-300 dark:border-stone-700 hover:border-stone-500 text-stone-800 dark:text-stone-200 transition-all cursor-pointer"
                >
                  <Globe size={15} className="text-[#C05638]" />
                  <span>Сайт-портфолио</span>
                </button>
              )}

              <span className="text-xs text-stone-500 font-mono">
                PDF A4, Mobile & HTML
              </span>
            </div>
          </div>

          {/* Right Column: Live Fan of Editorial Resumes */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-72 h-96 sm:w-80 sm:h-104">
              {/* Layer 3 */}
              <div className="absolute inset-0 bg-white dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 rounded-xs shadow-md transform rotate-6 translate-x-4 translate-y-3 p-4 opacity-50 pointer-events-none">
                <div className="h-3 w-24 bg-stone-300 dark:bg-stone-700 rounded-xs mb-3"></div>
                <div className="space-y-1.5">
                  <div className="h-2 w-full bg-stone-200 dark:bg-stone-800 rounded-xs"></div>
                  <div className="h-2 w-3/4 bg-stone-200 dark:bg-stone-800 rounded-xs"></div>
                </div>
              </div>

              {/* Layer 2 */}
              <div className="absolute inset-0 bg-white dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 rounded-xs shadow-lg transform -rotate-3 -translate-x-2 translate-y-1 p-5 opacity-75 pointer-events-none">
                <div className="h-3.5 w-32 bg-[#C05638]/40 rounded-xs mb-4"></div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-stone-200 dark:bg-stone-800 rounded-xs"></div>
                  <div className="h-2 w-5/6 bg-stone-200 dark:bg-stone-800 rounded-xs"></div>
                </div>
              </div>

              {/* Front Live Resume Card */}
              <div
                onClick={onStartEditing}
                className="absolute inset-0 bg-white dark:bg-[#201D1A] border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs shadow-xl p-6 cursor-pointer hover:-translate-y-1 transition-transform group"
              >
                <div className="border-b border-stone-200 dark:border-stone-800 pb-3 mb-4">
                  <span className="text-[10px] font-mono text-[#C05638] uppercase tracking-wider block mb-1">
                    Образец резюме
                  </span>
                  <div className="text-lg font-bold font-editorial text-stone-900 dark:text-stone-100">
                    {data.personal.fullName}
                  </div>
                  <div className="text-xs text-stone-500 font-medium">
                    {data.personal.position}
                  </div>
                </div>

                <div className="space-y-3 text-xs text-stone-700 dark:text-stone-300">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-stone-400 mb-1">Опыт</div>
                    <div className="font-semibold text-xs">Uzum Market · Lead Developer</div>
                    <div className="text-[11px] text-stone-500 line-clamp-2 mt-0.5">
                      Ускорил загрузку чекаута в 2.5 раза, перевёл ключевые модули на Next.js 14.
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono uppercase text-stone-400 mb-1">Ключевой стек</div>
                    <div className="flex flex-wrap gap-1">
                      {['React', 'TypeScript', 'Next.js', 'Tailwind'].map((tech) => (
                        <span key={tech} className="text-[10px] font-mono px-1.5 py-0.5 rounded-xs bg-stone-100 dark:bg-stone-800">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 left-6 right-6 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs text-[#C05638] font-medium">
                  <span>Редактировать образец</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto 3-Column Section */}
      <section className="border-t border-[#E7E2DA] dark:border-[#332F2B] py-16 bg-[#F3EFEA]/60 dark:bg-[#141312]/60">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-xs font-mono uppercase tracking-widest text-stone-400 mb-8">
            Принципы издания
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2.5">
              <div className="w-8 h-8 rounded-xs bg-white dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-900 dark:text-stone-100">
                <FileCheck size={16} />
              </div>
              <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                1. Редактор вместо магии
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Никаких генераций «вслепую» и эффектов печатной машинки. Редактор работает в режиме корректуры: зачёркивает канцелярит и объясняет каждую правку на полях.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-8 h-8 rounded-xs bg-white dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-900 dark:text-stone-100">
                <ShieldCheck size={16} />
              </div>
              <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                2. Защита от выдуманных фактов
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Алгоритм никогда не придумывает компании, цифры или технологии, которых не было в вашем исходном тексте. В резюме остаются только ваши реальные факты.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-8 h-8 rounded-xs bg-white dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-900 dark:text-stone-100">
                <Layers size={16} />
              </div>
              <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                3. Два формата: ПК и телефон
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Скачивайте классический A4 для печати или оптимизированный вертикальный свиток для удобного чтения рекрутерами со смартфона в Telegram.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E7E2DA] dark:border-[#332F2B] py-8 text-center text-xs text-stone-400 font-mono">
        <div>CV Builder · Премиальный цифровой крафт · 2026</div>
      </footer>
    </div>
  );
};
