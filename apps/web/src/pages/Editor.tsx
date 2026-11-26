import React, { useState, useEffect } from 'react';
import { useResumeStore, WizardStep } from '../store/resume';
import { TableOfContents } from '../components/TableOfContents';
import { PersonalStep } from '../features/wizard/PersonalStep';
import { ContactsStep } from '../features/wizard/ContactsStep';
import { ExperienceStep } from '../features/wizard/ExperienceStep';
import { ProjectsStep } from '../features/wizard/ProjectsStep';
import { EducationStep } from '../features/wizard/EducationStep';
import { SkillsStep } from '../features/wizard/SkillsStep';
import { DesignStep } from '../features/wizard/DesignStep';
import { PreviewDrawer } from '../features/preview/PreviewDrawer';
import { ExportModal } from '../features/export/ExportModal';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const STEP_SEQUENCE: WizardStep[] = [
  'personal',
  'contacts',
  'experience',
  'projects',
  'education',
  'skills',
  'design',
];

interface EditorProps {
  onOpenExport: () => void;
  isExportOpen: boolean;
  onCloseExport: () => void;
  onOpenPortfolioView?: () => void;
}

export const Editor: React.FC<EditorProps> = ({
  onOpenExport,
  isExportOpen,
  onCloseExport,
  onOpenPortfolioView,
}) => {
  const { activeStep, setActiveStep, togglePreview, isPinned } = useResumeStore();

  const currentIndex = STEP_SEQUENCE.indexOf(activeStep);
  const prevStep = currentIndex > 0 ? STEP_SEQUENCE[currentIndex - 1] : null;
  const nextStep = currentIndex < STEP_SEQUENCE.length - 1 ? STEP_SEQUENCE[currentIndex + 1] : null;

  // Keyboard shortcut Cmd/Ctrl + P to toggle preview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        togglePreview();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePreview]);

  const renderActiveStep = () => {
    switch (activeStep) {
      case 'personal':
        return <PersonalStep />;
      case 'contacts':
        return <ContactsStep />;
      case 'experience':
        return <ExperienceStep />;
      case 'projects':
        return <ProjectsStep />;
      case 'education':
        return <EducationStep />;
      case 'skills':
        return <SkillsStep />;
      case 'design':
        return <DesignStep />;
      default:
        return <PersonalStep />;
    }
  };

  return (
    <div className={`min-h-[calc(100vh-48px)] flex transition-all ${isPinned ? 'xl:pr-[680px]' : ''}`}>
      <div className="flex-1 max-w-6xl mx-auto px-4 sm:px-8 py-8 flex">
        {/* Left TOC */}
        <TableOfContents />

        {/* Center: Focused 760px Form Area */}
        <main className="flex-1 max-w-[760px] mx-auto pb-24">
          <div className="bg-white dark:bg-[#1C1A17] border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs p-6 sm:p-10 shadow-xs">
            {renderActiveStep()}

            {/* Bottom Step Navigation */}
            <div className="mt-10 pt-6 border-t border-[#E7E2DA] dark:border-[#332F2B] flex items-center justify-between">
              {prevStep ? (
                <button
                  onClick={() => setActiveStep(prevStep)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Назад</span>
                </button>
              ) : (
                <div></div>
              )}

              {nextStep ? (
                <button
                  onClick={() => setActiveStep(nextStep)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xs text-xs font-semibold bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Далее</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  onClick={onOpenExport}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xs text-xs font-semibold bg-[#C05638] hover:bg-[#9E422A] text-white shadow-xs transition-colors cursor-pointer"
                >
                  <span>Перейти к скачиванию</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Slide-over Preview Drawer */}
      <PreviewDrawer onOpenExport={onOpenExport} />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={onCloseExport}
        onOpenPortfolioView={onOpenPortfolioView}
      />
    </div>
  );
};
