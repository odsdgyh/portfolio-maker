import React from 'react';
import { useResumeStore } from '../../store/resume';

export const ContactsStep: React.FC = () => {
  const { data, updateData } = useResumeStore();
  const contacts = data.contacts;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
          Контакты для связи
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Каналы связи для рекрутеров. В мобильном формате отображаются крупными кнопками.
        </p>
      </div>

      <div className="border-t border-[#E7E2DA] dark:border-[#332F2B] pt-6 space-y-4">
        {/* Phone */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Номер телефона <span className="text-[#C05638]">*</span>
          </label>
          <input
            type="tel"
            value={contacts.phone}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                contacts: { ...prev.contacts, phone: e.target.value },
              }))
            }
            placeholder="+998 90 123 45 67"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 font-mono focus:outline-none focus:border-[#C05638] focus:ring-1 focus:ring-[#C05638]"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Электронная почта <span className="text-[#C05638]">*</span>
          </label>
          <input
            type="email"
            value={contacts.email}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                contacts: { ...prev.contacts, email: e.target.value },
              }))
            }
            placeholder="developer@example.com"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 font-mono focus:outline-none focus:border-[#C05638] focus:ring-1 focus:ring-[#C05638]"
          />
        </div>

        {/* Telegram */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Telegram
          </label>
          <input
            type="text"
            value={contacts.telegram || ''}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                contacts: { ...prev.contacts, telegram: e.target.value },
              }))
            }
            placeholder="@username"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          />
        </div>

        {/* LinkedIn */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Профиль LinkedIn
          </label>
          <input
            type="url"
            value={contacts.linkedin || ''}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                contacts: { ...prev.contacts, linkedin: e.target.value },
              }))
            }
            placeholder="https://linkedin.com/in/username"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          />
        </div>

        {/* Website / Portfolio */}
        <div>
          <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
            Сайт или GitHub
          </label>
          <input
            type="url"
            value={contacts.website || ''}
            onChange={(e) =>
              updateData((prev) => ({
                ...prev,
                contacts: { ...prev.contacts, website: e.target.value },
              }))
            }
            placeholder="https://github.com/username"
            className="w-full px-3 py-2 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] bg-white dark:bg-[#22201D] text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#C05638]"
          />
        </div>
      </div>
    </div>
  );
};
