import React from 'react';
import { useResumeStore } from '../../store/resume';
import { THEMES } from '@cv/templates';
import { TemplateIdType } from '@cv/shared';
import { Check } from 'lucide-react';

const TEMPLATES_INFO: { id: TemplateIdType; name: string; desc: string }[] = [
  { id: 'modern', name: 'Modern', desc: 'Двухколоночный с сайдбаром 32%. Идеален для IT и digital' },
  { id: 'classic', name: 'Classic', desc: 'Академическая одноколоночная верстка. Для банков и консалтинга' },
  { id: 'minimal', name: 'Minimal', desc: 'Швейцарская сетка 25/75, чистый воздух и строгая типографика' },
  { id: 'creative', name: 'Creative', desc: 'Акцентная шапка на всю ширину для продуктовых лидеров' },
  { id: 'ats', name: 'ATS Friendly', desc: 'Строго машиночитаемый монохром для автоматических систем скрининга' },
];

export const DesignStep: React.FC = () => {
  const { data, updateData } = useResumeStore();
  const design = data.design;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
          Оформление и тема
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Настройте шаблон, цветовую палитру и размер шрифта. Превью обновится мгновенно.
        </p>
      </div>

      {/* Template Selection */}
      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
          Шаблон резюме
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TEMPLATES_INFO.map((tmpl) => {
            const isSelected = design.templateId === tmpl.id;
            return (
              <button
                key={tmpl.id}
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    design: { ...prev.design, templateId: tmpl.id },
                  }))
                }
                className={`p-3 rounded-xs border text-left transition-all cursor-pointer relative ${
                  isSelected
                    ? 'border-[#C05638] bg-[#F9ECE8]/40 dark:bg-[#2C1A15]/40 ring-1 ring-[#C05638]'
                    : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] hover:border-stone-400'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 text-[#C05638]">
                    <Check size={14} />
                  </div>
                )}
                <div className="font-semibold text-xs text-stone-900 dark:text-stone-100 font-editorial">
                  {tmpl.name}
                </div>
                <div className="text-[11px] text-stone-500 mt-1 leading-snug">
                  {tmpl.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Theme Selection */}
      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
          Цветовой акцент документа
        </label>
        <p className="text-[11px] text-stone-400">
          Оттенки изразцов и книжных типографских чернил. Не влияют на нейтральность фона документа.
        </p>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {THEMES.map((theme) => {
            const isSelected = design.themeId === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    design: { ...prev.design, themeId: theme.id },
                  }))
                }
                className="flex flex-col items-center gap-1.5 p-2 rounded-xs border border-transparent hover:border-stone-300 dark:hover:border-stone-700 transition-all cursor-pointer"
              >
                <div
                  className="w-8 h-8 rounded-xs relative flex items-center justify-center shadow-xs"
                  style={{ backgroundColor: theme.accent }}
                >
                  {isSelected && <Check size={14} className="text-white drop-shadow-xs" />}
                </div>
                <span className="text-[10px] text-stone-600 dark:text-stone-400 font-mono text-center">
                  {theme.name.ru}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font & Sizing */}
      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-4">
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
          Типографика и масштаб
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
              Базовый шрифт резюме
            </label>
            <select
              value={design.font}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  design: { ...prev.design, font: e.target.value as any },
                }))
              }
              className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
            >
              <option value="spectral">Spectral (Книжная антиква высокого класса)</option>
              <option value="inter">Inter (Нейтральный технологичный гротеск)</option>
              <option value="onest">Onest (Современный швейцарский гротеск)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
              Масштаб текста
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['S', 'M', 'L'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() =>
                    updateData((prev) => ({
                      ...prev,
                      design: { ...prev.design, fontSize: size },
                    }))
                  }
                  className={`py-1.5 rounded-xs text-xs font-mono transition-colors cursor-pointer border ${
                    design.fontSize === size
                      ? 'border-[#C05638] bg-[#F9ECE8] dark:bg-[#2C1A15] text-[#C05638] font-bold'
                      : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {size === 'S' ? 'Компактный' : size === 'M' ? 'Стандарт' : 'Крупный'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
