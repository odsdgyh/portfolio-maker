import { LangType, SectionKeyType } from '@cv/shared';

export const SECTION_TITLES: Record<LangType, Record<SectionKeyType | 'contacts' | 'present' | 'period', string>> = {
  ru: {
    summary: 'О себе',
    strengths: 'Ключевые преимущества',
    experience: 'Опыт работы',
    projects: 'Проекты',
    education: 'Образование',
    skills: 'Навыки',
    languages: 'Языки',
    contacts: 'Контакты',
    present: 'по настоящее время',
    period: 'Период',
  },
  uz: {
    summary: 'O‘zim haqimda',
    strengths: 'Asosiy afzalliklar',
    experience: 'Ish tajribasi',
    projects: 'Loyihalar',
    education: 'Ta’lim',
    skills: 'Ko‘nikmalar',
    languages: 'Tillar',
    contacts: 'Aloqa',
    present: 'hozirgi vaqtgacha',
    period: 'Davr',
  },
  en: {
    summary: 'Professional Summary',
    strengths: 'Key Strengths',
    experience: 'Work Experience',
    projects: 'Projects',
    education: 'Education',
    skills: 'Skills',
    languages: 'Languages',
    contacts: 'Contacts',
    present: 'Present',
    period: 'Period',
  },
};

export function getSectionTitle(key: SectionKeyType | 'contacts' | 'present', lang: LangType = 'ru'): string {
  return SECTION_TITLES[lang]?.[key] || SECTION_TITLES.ru[key] || key;
}
