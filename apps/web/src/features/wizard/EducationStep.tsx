import React from 'react';
import { useResumeStore } from '../../store/resume';
import { Plus, Trash2 } from 'lucide-react';
import { EducationLevelType } from '@cv/shared';

const EDUCATION_LEVELS: { id: EducationLevelType; title: string }[] = [
  { id: 'bachelor', title: 'Бакалавриат' },
  { id: 'master', title: 'Магистратура' },
  { id: 'vocational', title: 'Колледж / Среднее специальное' },
  { id: 'secondary', title: 'Среднее общее' },
  { id: 'course', title: 'Курсы и программы' },
  { id: 'certificate', title: 'Сертификат' },
];

export const EducationStep: React.FC = () => {
  const { data, addEducation, updateEducation, removeEducation } = useResumeStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
            Образование
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Высшее образование, курсы повышения квалификации или профильные сертификаты.
          </p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 cursor-pointer"
        >
          <Plus size={14} />
          <span>Добавить образование</span>
        </button>
      </div>

      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-4 space-y-4">
        {data.education.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-stone-200 dark:border-stone-800 rounded-xs">
            <p className="text-xs text-stone-500 mb-3">Записей об образовании пока нет</p>
            <button
              onClick={addEducation}
              className="px-3 py-1.5 text-xs bg-[#C05638] text-white rounded-xs"
            >
              Добавить университет или курс
            </button>
          </div>
        ) : (
          data.education.map((edu) => (
            <div
              key={edu.id}
              className="border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs bg-white dark:bg-[#1E1C19] p-4 space-y-3 relative shadow-xs"
            >
              <button
                onClick={() => removeEducation(edu.id)}
                className="absolute top-3 right-3 p-1 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                title="Удалить запись"
              >
                <Trash2 size={14} />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Учебное заведение
                  </label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                    placeholder="Ташкентский университет информационных технологий"
                    className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Специальность / факультет
                  </label>
                  <input
                    type="text"
                    value={edu.specialty}
                    onChange={(e) => updateEducation(edu.id, { specialty: e.target.value })}
                    placeholder="Программная инженерия"
                    className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Степень / уровень
                  </label>
                  <select
                    value={edu.level}
                    onChange={(e) =>
                      updateEducation(edu.id, { level: e.target.value as EducationLevelType })
                    }
                    className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
                  >
                    {EDUCATION_LEVELS.map((lvl) => (
                      <option key={lvl.id} value={lvl.id}>
                        {lvl.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Год окончания
                  </label>
                  <input
                    type="number"
                    min={1970}
                    max={2035}
                    value={edu.graduationYear}
                    onChange={(e) =>
                      updateEducation(edu.id, { graduationYear: parseInt(e.target.value, 10) || 2022 })
                    }
                    className="w-full px-3 py-1.5 rounded-xs border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#22201D] text-xs text-stone-900 dark:text-stone-100 font-mono focus:outline-none focus:border-[#C05638]"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
