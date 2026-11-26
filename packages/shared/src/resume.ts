import { z } from 'zod';

export const Lang = z.enum(['ru', 'uz', 'en']);
export type LangType = z.infer<typeof Lang>;

export const TemplateId = z.enum(['classic', 'modern', 'minimal', 'creative', 'ats']);
export type TemplateIdType = z.infer<typeof TemplateId>;

export const SectionKey = z.enum([
  'summary',
  'strengths',
  'experience',
  'projects',
  'education',
  'skills',
  'languages',
]);
export type SectionKeyType = z.infer<typeof SectionKey>;

export const EducationLevel = z.enum([
  'secondary',
  'vocational',
  'bachelor',
  'master',
  'course',
  'certificate',
]);
export type EducationLevelType = z.infer<typeof EducationLevel>;

export const LangLevel = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'native']);
export type LangLevelType = z.infer<typeof LangLevel>;

export const PersonalSchema = z.object({
  fullName: z.string().trim().min(2, 'Минимум 2 символа').max(80, 'Максимум 80 символов'),
  position: z.string().trim().min(2, 'Минимум 2 символа').max(100, 'Максимум 100 символов'),
  birthDate: z.string().optional(),
  showAge: z.boolean().default(false),
  hideBirthDate: z.boolean().default(false),
  city: z.string().trim().max(60).optional(),
  photoUrl: z.string().optional(),
});
export type Personal = z.infer<typeof PersonalSchema>;

export const ContactsSchema = z.object({
  phone: z.string().trim().min(5, 'Укажите телефон'),
  email: z.string().trim().email('Некорректный email'),
  telegram: z.string().trim().optional(),
  linkedin: z.string().trim().optional(),
  website: z.string().trim().optional(),
});
export type Contacts = z.infer<typeof ContactsSchema>;

export const ExperienceItem = z.object({
  id: z.string(),
  company: z.string().trim().min(1, 'Укажите компанию'),
  role: z.string().trim().min(1, 'Укажите должность'),
  startDate: z.string(),
  endDate: z.string().nullable(), // null = по настоящее время
  rawDescription: z.string().max(1500),
  aiBullets: z.array(z.string().max(250)).optional(),
  aiNotes: z.array(z.string()).optional(),
  highlights: z.array(z.number().int()).optional(),
  useAi: z.boolean().default(true),
});
export type ExperienceItemType = z.infer<typeof ExperienceItem>;

export const ProjectItem = z.object({
  id: z.string(),
  name: z.string().trim().min(1, 'Название проекта'),
  link: z.string().optional(),
  rawDescription: z.string().max(1000),
  aiBullets: z.array(z.string().max(250)).optional(),
});
export type ProjectItemType = z.infer<typeof ProjectItem>;

export const EducationItem = z.object({
  id: z.string(),
  institution: z.string().trim().min(1, 'Учебное заведение'),
  specialty: z.string().trim().min(1, 'Специальность / факультет'),
  level: EducationLevel.default('bachelor'),
  graduationYear: z.number().int().min(1960).max(2040),
});
export type EducationItemType = z.infer<typeof EducationItem>;

export const SkillItem = z.object({
  name: z.string().trim().min(1),
  level: z.number().int().min(1).max(5).optional(),
});
export type SkillItemType = z.infer<typeof SkillItem>;

export const LanguageItem = z.object({
  name: z.string().trim().min(1),
  level: LangLevel.default('B2'),
});
export type LanguageItemType = z.infer<typeof LanguageItem>;

export const SkillsSchema = z.object({
  hard: z.array(SkillItem).default([]),
  soft: z.array(z.string().trim()).default([]),
  languages: z.array(LanguageItem).default([]),
});
export type Skills = z.infer<typeof SkillsSchema>;

export const StrengthItem = z.object({
  title: z.string().max(80),
  evidence: z.string().max(250),
});
export type StrengthItemType = z.infer<typeof StrengthItem>;

export const AiSchema = z.object({
  summary: z.string().max(800).optional(),
  strengths: z.array(StrengthItem).default([]),
  tone: z.enum(['neutral', 'confident', 'creative']).default('neutral'),
  generatedAt: z.string().optional(),
  inputHash: z.string().optional(),
});
export type AiData = z.infer<typeof AiSchema>;

export const DesignSchema = z.object({
  templateId: TemplateId.default('modern'),
  themeId: z.string().default('terracotta'),
  customAccent: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  font: z.enum(['spectral', 'onest', 'inter', 'pt']).default('spectral'),
  fontSize: z.enum(['S', 'M', 'L']).default('M'),
  sectionOrder: z.array(SectionKey).default([
    'summary',
    'strengths',
    'experience',
    'projects',
    'education',
    'skills',
    'languages',
  ]),
  hiddenSections: z.array(SectionKey).default([]),
});
export type DesignData = z.infer<typeof DesignSchema>;

export const ResumeDataSchema = z.object({
  id: z.string(),
  schemaVersion: z.literal(1).default(1),
  language: Lang.default('ru'),
  noExperience: z.boolean().default(false),
  personal: PersonalSchema,
  contacts: ContactsSchema,
  experience: z.array(ExperienceItem).default([]),
  projects: z.array(ProjectItem).default([]),
  education: z.array(EducationItem).default([]),
  skills: SkillsSchema,
  ai: AiSchema.default({ strengths: [], tone: 'neutral' }),
  design: DesignSchema.default({
    templateId: 'modern',
    themeId: 'terracotta',
    font: 'spectral',
    fontSize: 'M',
    sectionOrder: [
      'summary',
      'strengths',
      'experience',
      'projects',
      'education',
      'skills',
      'languages',
    ],
    hiddenSections: [],
  }),
  updatedAt: z.string(),
});
export type ResumeData = z.infer<typeof ResumeDataSchema>;

export function createInitialResume(id: string = crypto.randomUUID(), lang: LangType = 'ru'): ResumeData {
  return {
    id,
    schemaVersion: 1,
    language: lang,
    noExperience: false,
    personal: {
      fullName: 'Иван Петров',
      position: 'Senior Frontend Engineer',
      birthDate: '1996-05-14',
      showAge: true,
      hideBirthDate: false,
      city: 'Ташкент',
      photoUrl: '',
    },
    contacts: {
      phone: '+998 90 123 45 67',
      email: 'ivan.petrov@example.com',
      telegram: '@ivan_dev',
      linkedin: 'https://linkedin.com/in/ivan-petrov',
      website: 'https://ivanpetrov.dev',
    },
    experience: [
      {
        id: crypto.randomUUID(),
        company: 'Uzum Market',
        role: 'Lead Frontend Developer',
        startDate: '2022-03',
        endDate: null,
        rawDescription: 'Руководил командой из 5 инженеров, оптимизировал чекаут и корзину, перевели проект на Next.js, ускорили загрузку в 2.5 раза.',
        aiBullets: [
          'Руководил продуктовой командой фронтенда из 5 инженеров: проводил код-ревью, распределял задачи и выстроил процессы CI/CD',
          'Перевёл ключевые модули оформления заказа на Next.js 14, сократив Time to Interactive на 40%',
          'Оптимизировал производительность клиентской части корзины, ускорив загрузку страниц в 2.5 раза',
          'Спроектировал дизайн-систему компонентов для веб-витрины с ежедневной аудиторией более 100K пользователей',
        ],
        aiNotes: [
          'Перевёл процессы в измеримые результаты',
          'Уточнил технический стек и метрики',
        ],
        highlights: [1, 2],
        useAi: true,
      },
      {
        id: crypto.randomUUID(),
        company: 'Saber Publisher',
        role: 'Frontend Developer',
        startDate: '2020-01',
        endDate: '2022-02',
        rawDescription: 'Разрабатывал медиа-платформу и личный кабинет авторов на React и TypeScript, настроил адаптивную верстку и автотесты.',
        aiBullets: [
          'Разработал адаптивную платформу для публикации медиа-контента на React и TypeScript',
          'Внедрил сквозную типизацию и покрыл критические сценарии модульными тестами (Jest, Testing Library)',
          'Сократил объём бандла на 35% за счёт код-сплиттинга и оптимизации ассетов',
        ],
        aiNotes: [
          'Убрал общие формулировки, структурировал достижения',
        ],
        highlights: [2],
        useAi: true,
      },
    ],
    projects: [
      {
        id: crypto.randomUUID(),
        name: 'Design System Kit',
        link: 'https://github.com/ivan-dev/design-system',
        rawDescription: 'Опенсорс библиотека доступных компонентов с поддержкой WCAG 2.1 AA.',
        aiBullets: [
          'Создал открытую библиотеку компонентов React + Tailwind с полным соответствием WCAG 2.1 AA',
        ],
      },
    ],
    education: [
      {
        id: crypto.randomUUID(),
        institution: 'Ташкентский университет информационных технологий (ТУИТ)',
        specialty: 'Программная инженерия',
        level: 'bachelor',
        graduationYear: 2018,
      },
    ],
    skills: {
      hard: [
        { name: 'TypeScript', level: 5 },
        { name: 'React', level: 5 },
        { name: 'Next.js', level: 5 },
        { name: 'Tailwind CSS', level: 5 },
        { name: 'Node.js', level: 4 },
        { name: 'PostgreSQL', level: 4 },
        { name: 'Docker', level: 3 },
        { name: 'Jest / Vitest', level: 4 },
      ],
      soft: [
        'Техническое лидерство',
        'Архитектурное проектирование',
        'Наставничество (mentoring)',
        'Управление сроками и декомпозиция',
      ],
      languages: [
        { name: 'Русский', level: 'native' },
        { name: 'Узбекский', level: 'C1' },
        { name: 'Английский', level: 'B2' },
      ],
    },
    ai: {
      summary: 'Инженер-разработчик интерфейсов с 6+ годами опыта создания высоконагруженных веб-приложений и дизайн-систем. Специализируюсь на React, TypeScript и Next.js. Умею переводить бизнес-требования в надёжные архитектурные решения с измеримым влиянием на скорость загрузки и конверсию продукта.',
      strengths: [
        {
          title: 'Оптимизация производительности',
          evidence: 'Ускорил загрузку чекаута в 2.5 раза и снизил TTI на 40% в Uzum Market.',
        },
        {
          title: 'Техническое наставничество',
          evidence: 'Успешно лидировал команду из 5 фронтенд-инженеров.',
        },
        {
          title: 'Культура доступности и качества',
          evidence: 'Автор дизайн-системы с соответствием стандартам доступности WCAG 2.1 AA.',
        },
      ],
      tone: 'confident',
      generatedAt: new Date().toISOString(),
    },
    design: {
      templateId: 'modern',
      themeId: 'terracotta',
      font: 'spectral',
      fontSize: 'M',
      sectionOrder: [
        'summary',
        'strengths',
        'experience',
        'projects',
        'education',
        'skills',
        'languages',
      ],
      hiddenSections: [],
    },
    updatedAt: new Date().toISOString(),
  };
}
