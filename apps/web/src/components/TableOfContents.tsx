import React from 'react';
import { useResumeStore, WizardStep } from '../store/resume';

interface StepInfo {
  id: WizardStep;
  title: string;
  num: number;
}

const STEPS: StepInfo[] = [
  { id: 'personal', title: 'Личные данные', num: 1 },
  { id: 'contacts', title: 'Контакты', num: 2 },
  { id: 'experience', title: 'Опыт работы', num: 3 },
  { id: 'projects', title: 'Проекты', num: 4 },
  { id: 'education', title: 'Образование', num: 5 },
  { id: 'skills', title: 'Навыки и языки', num: 6 },
  { id: 'design', title: 'Оформление и тема', num: 7 },
];

export const TableOfContents: React.FC = () => {
  const { data, activeStep, setActiveStep } = useResumeStore();

  const getStepStatus = (id: WizardStep): string => {
    switch (id) {
      case 'personal':
        return data.personal.fullName && data.personal.position ? '✓' : '';
      case 'contacts':
        return data.contacts.phone && data.contacts.email ? '✓' : '';
      case 'experience':
        return data.experience.length > 0 ? `${data.experience.length} ${data.experience.length === 1 ? 'запись' : 'записи'}` : '';
      case 'projects':
        const projCount = data.projects?.length || 0;
        return projCount > 0 ? `${projCount}` : '';
      case 'education':
        return data.education.length > 0 ? `${data.education.length}` : '';
      case 'skills':
        const count = data.skills.hard.length + data.skills.soft.length;
        return count > 0 ? `${count}` : '';
      case 'design':
        return data.design.templateId;
      default:
        return '';
    }
  };

  return (
    <nav className="w-56 pr-6 shrink-0 hidden lg:block sticky top-20 self-start">
      <div className="text-[11px] font-mono uppercase tracking-widest text-stone-400 mb-3 pb-1 border-b border-[#E7E2DA] dark:border-[#332F2B]">
        Содержание
      </div>

      <div className="space-y-1 text-xs">
        {STEPS.map((step) => {
          const isActive = activeStep === step.id;
          const status = getStepStatus(step.id);

          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`w-full flex items-baseline text-left py-1.5 px-2 rounded-xs group transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-[#22201D] text-[#C05638] dark:text-[#E07A5F] font-semibold shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <span className="shrink-0">{step.title}</span>

              {/* Dotted Leader */}
              <span className="flex-1 mx-1.5 border-b border-dotted border-stone-300 dark:border-stone-700 h-2.5"></span>

              <span className="font-mono text-[11px] text-stone-400 shrink-0 tabular-nums">
                {step.num}
              </span>

              {status && (
                <span className="ml-2 font-mono text-[10px] text-stone-500 shrink-0">
                  {status}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
