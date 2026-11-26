import React, { useState } from 'react';
import { useResumeStore } from '../../store/resume';
import { editExperienceWithAi } from '../../lib/aiMock';
import { Plus, Trash2, ChevronDown, ChevronUp, Pencil, Check, Undo2, GripVertical, Loader2 } from 'lucide-react';

export const ExperienceStep: React.FC = () => {
  const { data, updateExperience, addExperience, removeExperience } = useResumeStore();
  const [expandedId, setExpandedId] = useState<string | null>(data.experience[0]?.id || null);
  const [editingWithAiId, setEditingWithAiId] = useState<string | null>(null);

  const handleAiEdit = async (expId: string) => {
    const item = data.experience.find((e) => e.id === expId);
    if (!item) return;

    setEditingWithAiId(expId);
    try {
      const result = await editExperienceWithAi(item.role, item.company, item.rawDescription);
      updateExperience(expId, {
        aiBullets: result.bullets,
        aiNotes: result.notes,
        useAi: true,
      });
    } finally {
      setEditingWithAiId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
            Опыт работы
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Пишите своими словами. Редактор переведёт обязанности в конкретные результаты.
          </p>
        </div>

        <button
          onClick={addExperience}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 cursor-pointer"
        >
          <Plus size={14} />
          <span>Добавить место работы</span>
        </button>
      </div>

      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-4 space-y-4">
        {data.experience.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-stone-200 dark:border-stone-800 rounded-xs">
            <p className="text-xs text-stone-500 mb-3">Записей об опыте работы пока нет</p>
            <button
              onClick={addExperience}
              className="px-3 py-1.5 text-xs bg-[#C05638] text-white rounded-xs"
            >
              Добавить первое место работы
            </button>
          </div>
        ) : (
          data.experience.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            const isProcessing = editingWithAiId === exp.id;

            return (
              <div
                key={exp.id}
                className="border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs bg-white dark:bg-[#1E1C19] overflow-hidden transition-all shadow-xs"
              >
                {/* Header row */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-stone-50/50 dark:hover:bg-stone-900/50"
                >
                  <div className="flex items-center gap-2">
                    <GripVertical size={14} className="text-stone-400 opacity-60" />
                    <div>
                      <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {exp.role || 'Должность не указана'}
                        {exp.company && <span className="text-stone-500 font-normal"> · {exp.company}</span>}
                      </h3>
                      <div className="text-[11px] font-mono text-stone-400 mt-0.5">
                        {exp.startDate || 'Период'} — {exp.endDate || 'по наст. время'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeExperience(exp.id);
                      }}
                      className="p-1 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                      title="Удалить запись"
                    >
                      <Trash2 size={14} />
                    </button>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {/* Expanded Form */}
                {isExpanded && (
                  <div className="p-4 border-t border-[#E7E2DA] dark:border-[#332F2B] bg-[#FAF8F5]/30 dark:bg-stone-900/20 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                          Компания
                        </label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                          placeholder="Uzum / Yandex / EPAM"
                          className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                          Должность
                        </label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                          placeholder="Senior Frontend Developer"
                          className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                        />
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                          Начало работы
                        </label>
                        <input
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                          Окончание работы
                        </label>
                        <input
                          type="month"
                          disabled={exp.endDate === null}
                          value={exp.endDate || ''}
                          onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 font-mono disabled:opacity-50"
                        />
                        <label className="inline-flex items-center gap-1.5 mt-1 text-[11px] text-stone-500 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={exp.endDate === null}
                            onChange={(e) =>
                              updateExperience(exp.id, { endDate: e.target.checked ? null : '2023-12' })
                            }
                            className="rounded-xs text-[#C05638] focus:ring-0"
                          />
                          <span>По настоящее время</span>
                        </label>
                      </div>
                    </div>

                    {/* Raw Text Input */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                          Что делали и какие результаты получили (черновик)
                        </label>
                        <span className="font-mono text-[10px] text-stone-400">
                          {exp.rawDescription.length} / 1500
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={exp.rawDescription}
                        onChange={(e) => updateExperience(exp.id, { rawDescription: e.target.value })}
                        placeholder="Руководил командой из 4 человек, делали новый сайт на React, ускорили отклик страниц, сократили время оформления заказа..."
                        className="w-full p-2.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638] leading-relaxed"
                      />
                    </div>

                    {/* AI Editorial Trigger Button */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleAiEdit(exp.id)}
                        disabled={isProcessing}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-white cursor-pointer disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 size={13} className="animate-spin" />
                            <span>Редактор формулирует опыт...</span>
                          </>
                        ) : (
                          <>
                            <Pencil size={13} />
                            <span>Отредактировать текст</span>
                          </>
                        )}
                      </button>

                      {exp.aiBullets && exp.aiBullets.length > 0 && (
                        <button
                          onClick={() => updateExperience(exp.id, { useAi: !exp.useAi })}
                          className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 underline cursor-pointer"
                        >
                          {exp.useAi ? 'Показать мой черновик' : 'Показать правки редактора'}
                        </button>
                      )}
                    </div>

                    {/* AI Diff Panel */}
                    {exp.useAi && exp.aiBullets && exp.aiBullets.length > 0 && (
                      <div className="mt-3 p-4 border border-[#E7E2DA] dark:border-[#332F2B] bg-[#FAF8F5] dark:bg-[#161412] rounded-xs space-y-3">
                        <div className="flex justify-between items-center text-[11px] font-mono uppercase tracking-wider text-stone-400 pb-2 border-b border-stone-200 dark:border-stone-800">
                          <span>Редактура ИИ (Diff-режим)</span>
                          <span className="text-emerald-700 dark:text-emerald-400">Готово к включению в резюме</span>
                        </div>

                        {/* Strikethrough raw text */}
                        {exp.rawDescription && (
                          <div className="text-xs text-stone-400 line-through bg-[#FCEEEB] dark:bg-[#331816] p-2 rounded-xs border border-red-200/50">
                            {exp.rawDescription}
                          </div>
                        )}

                        {/* Generated action bullets */}
                        <div className="space-y-1.5">
                          {exp.aiBullets.map((bullet, bIdx) => (
                            <div
                              key={bIdx}
                              className="text-xs p-2 rounded-xs bg-[#EEF6F2] dark:bg-[#162E23] text-stone-900 dark:text-stone-100 border border-emerald-200/50 flex items-start justify-between gap-2"
                            >
                              <div className="flex items-start gap-1.5 flex-1">
                                <span className="text-emerald-700 font-bold select-none">•</span>
                                <input
                                  type="text"
                                  value={bullet}
                                  onChange={(e) => {
                                    const updatedBullets = [...(exp.aiBullets || [])];
                                    updatedBullets[bIdx] = e.target.value;
                                    updateExperience(exp.id, { aiBullets: updatedBullets });
                                  }}
                                  className="w-full bg-transparent border-none text-xs text-stone-900 dark:text-stone-100 focus:outline-none"
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Editorial Margin Notes */}
                        {exp.aiNotes && exp.aiNotes.length > 0 && (
                          <div className="pt-2 border-t border-stone-200 dark:border-stone-800 space-y-1">
                            {exp.aiNotes.map((note, nIdx) => (
                              <div
                                key={nIdx}
                                className="text-xs font-editorial italic text-[#92400E] dark:text-[#FBBF24] flex items-center gap-1.5"
                              >
                                <span className="font-mono text-[10px] not-italic opacity-60">↳</span>
                                <span>{note}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
