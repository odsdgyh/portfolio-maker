import React, { useState } from 'react';
import { useResumeStore } from '../../store/resume';
import { POPULAR_POSITIONS } from '@cv/shared';
import { Upload, X, User } from 'lucide-react';

export const PersonalStep: React.FC = () => {
  const { data, updateData } = useResumeStore();
  const personal = data.personal;
  const [positionQuery, setPositionQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredPositions = POPULAR_POSITIONS.filter((pos) =>
    pos.toLowerCase().includes((positionQuery || personal.position).toLowerCase())
  ).slice(0, 5);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Размер файла не должен превышать 5 МБ');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        updateData((prev) => ({
          ...prev,
          personal: { ...prev.personal, photoUrl: result },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    updateData((prev) => ({
      ...prev,
      personal: { ...prev.personal, photoUrl: '' },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
          Личные данные
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Базовая информация, которая будет отображаться в шапке резюме.
        </p>
      </div>

      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-5">
        {/* Photo Upload */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-2">
            Фотография (необязательно)
          </label>
          <div className="flex items-center gap-4">
            <div className="w-18 h-18 rounded-xs border border-dashed border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 flex items-center justify-center overflow-hidden shrink-0 relative">
              {personal.photoUrl ? (
                <>
                  <img src={personal.photoUrl} alt="Фото" className="w-full h-full object-cover" />
                  <button
                    onClick={removePhoto}
                    className="absolute top-1 right-1 p-0.5 bg-stone-900/80 text-white rounded-full hover:bg-black cursor-pointer"
                    title="Удалить фото"
                  >
                    <X size={12} />
                  </button>
                </>
              ) : (
                <User size={24} className="text-stone-400" />
              )}
            </div>

            <div>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer text-stone-800 dark:text-stone-200">
                <Upload size={13} />
                <span>Загрузить фото</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </label>
              <div className="text-[11px] text-stone-400 mt-1">
                JPG, PNG или WEBP до 5 МБ
              </div>
            </div>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Имя и фамилия <span className="text-[#C05638]">*</span>
          </label>
          <input
            type="text"
            value={personal.fullName}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                personal: { ...prev.personal, fullName: e.target.value },
              }))
            }
            placeholder="Иван Петров"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638] focus:ring-1 focus:ring-[#C05638]"
          />
        </div>

        {/* Position with Autocomplete */}
        <div className="relative">
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Желаемая должность <span className="text-[#C05638]">*</span>
          </label>
          <input
            type="text"
            value={personal.position}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            onChange={(e) => {
              setPositionQuery(e.target.value);
              updateData((prev) => ({
                ...prev,
                personal: { ...prev.personal, position: e.target.value },
              }));
            }}
            placeholder="Lead Frontend Developer"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638] focus:ring-1 focus:ring-[#C05638]"
          />

          {showSuggestions && filteredPositions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 rounded-xs shadow-lg z-20 overflow-hidden text-xs">
              {filteredPositions.map((pos) => (
                <button
                  key={pos}
                  onMouseDown={() => {
                    updateData((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, position: pos },
                    }));
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200"
                >
                  {pos}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Город проживания
          </label>
          <input
            type="text"
            value={personal.city || ''}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                personal: { ...prev.personal, city: e.target.value },
              }))
            }
            placeholder="Ташкент / Удалённо"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638] focus:ring-1 focus:ring-[#C05638]"
          />
        </div>

        {/* Birth date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
              Дата рождения
            </label>
            <input
              type="date"
              value={personal.birthDate || ''}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, birthDate: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
            />
          </div>

          <div className="pb-2">
            <label className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={personal.hideBirthDate || false}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, hideBirthDate: e.target.checked },
                  }))
                }
                className="rounded-xs border-stone-300 text-[#C05638] focus:ring-0"
              />
              <span>Не показывать дату в резюме</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
