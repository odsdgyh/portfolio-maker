import React, { useState } from 'react';
import { useResumeStore } from '../../store/resume';
import { POPULAR_HARD_SKILLS, POPULAR_SOFT_SKILLS, LangLevelType } from '@cv/shared';
import { X, Plus } from 'lucide-react';

const CEFR_LEVELS: { id: LangLevelType; label: string }[] = [
  { id: 'native', label: 'Родной язык (Native)' },
  { id: 'C2', label: 'C2 (В совершенстве)' },
  { id: 'C1', label: 'C1 (Продвинутый)' },
  { id: 'B2', label: 'B2 (Средне-продвинутый)' },
  { id: 'B1', label: 'B1 (Пороговый)' },
  { id: 'A2', label: 'A2 (Элементарный)' },
  { id: 'A1', label: 'A1 (Начальный)' },
];

export const SkillsStep: React.FC = () => {
  const {
    data,
    addHardSkill,
    removeHardSkill,
    addSoftSkill,
    removeSoftSkill,
    addLanguage,
    removeLanguage,
  } = useResumeStore();

  const [customHard, setCustomHard] = useState('');
  const [customSoft, setCustomSoft] = useState('');
  const [newLangName, setNewLangName] = useState('');
  const [newLangLevel, setNewLangLevel] = useState<LangLevelType>('B2');

  const handleAddCustomHard = (e: React.FormEvent) => {
    e.preventDefault();
    if (customHard.trim()) {
      addHardSkill(customHard.trim());
      setCustomHard('');
    }
  };

  const handleAddCustomSoft = (e: React.FormEvent) => {
    e.preventDefault();
    if (customSoft.trim()) {
      addSoftSkill(customSoft.trim());
      setCustomSoft('');
    }
  };

  const handleAddLanguage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLangName.trim()) {
      addLanguage(newLangName.trim(), newLangLevel);
      setNewLangName('');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
          Навыки и языки
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Технический стек, ключевые компетенции и знание иностранных языков.
        </p>
      </div>

      {/* Hard Skills */}
      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
          Технические навыки (Hard Skills)
        </label>

        {/* Selected Hard Skills */}
        <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 bg-stone-50 dark:bg-stone-900/50 rounded-xs border border-stone-200 dark:border-stone-800">
          {data.skills.hard.map((skill) => (
            <span
              key={skill.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-white dark:bg-[#22201D] text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 shadow-xs"
            >
              <span>{skill.name}</span>
              <button
                onClick={() => removeHardSkill(skill.name)}
                className="text-stone-400 hover:text-red-500 cursor-pointer"
              >
                <X size={12} />
              </button>
            </span>
          ))}
          {data.skills.hard.length === 0 && (
            <span className="text-xs text-stone-400 italic">Навыки пока не добавлены</span>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleAddCustomHard} className="flex gap-2">
          <input
            type="text"
            value={customHard}
            onChange={(e) => setCustomHard(e.target.value)}
            placeholder="Введите свой навык, например Docker или GraphQL..."
            className="flex-1 px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-xs text-xs font-medium bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 cursor-pointer"
          >
            Добавить
          </button>
        </form>

        {/* Suggestions */}
        <div>
          <span className="text-[11px] text-stone-400 block mb-1.5">Популярные рекомендации:</span>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_HARD_SKILLS.filter(
              (s) => !data.skills.hard.some((h) => h.name.toLowerCase() === s.toLowerCase())
            )
              .slice(0, 10)
              .map((s) => (
                <button
                  key={s}
                  onClick={() => addHardSkill(s)}
                  className="px-2 py-0.5 rounded-full text-[11px] font-mono border border-dashed border-stone-300 dark:border-stone-700 hover:border-stone-500 text-stone-600 dark:text-stone-300 cursor-pointer"
                >
                  + {s}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Soft Skills */}
      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
          Профессиональные качества (Soft Skills)
        </label>

        <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 bg-stone-50 dark:bg-stone-900/50 rounded-xs border border-stone-200 dark:border-stone-800">
          {data.skills.soft.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-white dark:bg-[#22201D] text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 shadow-xs"
            >
              <span>{s}</span>
              <button
                onClick={() => removeSoftSkill(s)}
                className="text-stone-400 hover:text-red-500 cursor-pointer"
              >
                <X size={12} />
              </button>
            </span>
          ))}
          {data.skills.soft.length === 0 && (
            <span className="text-xs text-stone-400 italic">Качества пока не добавлены</span>
          )}
        </div>

        <form onSubmit={handleAddCustomSoft} className="flex gap-2">
          <input
            type="text"
            value={customSoft}
            onChange={(e) => setCustomSoft(e.target.value)}
            placeholder="Например, Наставничество или Управление ожиданиями..."
            className="flex-1 px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-xs text-xs font-medium bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 cursor-pointer"
          >
            Добавить
          </button>
        </form>

        <div className="flex flex-wrap gap-1.5">
          {POPULAR_SOFT_SKILLS.filter((s) => !data.skills.soft.includes(s))
            .slice(0, 6)
            .map((s) => (
              <button
                key={s}
                onClick={() => addSoftSkill(s)}
                className="px-2 py-0.5 rounded-full text-[11px] border border-dashed border-stone-300 dark:border-stone-700 hover:border-stone-500 text-stone-600 dark:text-stone-300 cursor-pointer"
              >
                + {s}
              </button>
            ))}
        </div>
      </div>

      {/* Languages */}
      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
          Владение языками
        </label>

        <div className="space-y-2">
          {data.skills.languages.map((l) => (
            <div
              key={l.name}
              className="flex items-center justify-between p-2 rounded-xs border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#22201D] text-xs"
            >
              <div className="flex items-center gap-3">
                <span className="font-semibold text-stone-900 dark:text-stone-100">{l.name}</span>
                <span className="font-mono text-[11px] text-stone-500 uppercase px-1.5 py-0.5 rounded-xs bg-stone-100 dark:bg-stone-800">
                  {l.level}
                </span>
              </div>
              <button
                onClick={() => removeLanguage(l.name)}
                className="text-stone-400 hover:text-red-500 cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddLanguage} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            value={newLangName}
            onChange={(e) => setNewLangName(e.target.value)}
            placeholder="Например, Немецкий"
            className="sm:col-span-1 px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          />
          <select
            value={newLangLevel}
            onChange={(e) => setNewLangLevel(e.target.value as LangLevelType)}
            className="sm:col-span-1 px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          >
            {CEFR_LEVELS.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                {lvl.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="sm:col-span-1 px-3 py-1.5 rounded-xs text-xs font-medium bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 cursor-pointer"
          >
            Добавить язык
          </button>
        </form>
      </div>
    </div>
  );
};
