import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData, createInitialResume, SectionKeyType, LangType } from '@cv/shared';

export type WizardStep = 'personal' | 'contacts' | 'experience' | 'projects' | 'education' | 'skills' | 'design';

interface ResumeStore {
  data: ResumeData;
  activeStep: WizardStep;
  themeMode: 'light' | 'dark';
  saveState: 'idle' | 'saving' | 'saved';
  lastSavedTime: string;

  // Preview Drawer State
  isPreviewOpen: boolean;
  isPinned: boolean;
  previewFormat: 'desktop' | 'mobile';
  previewScale: number;

  // Actions
  setActiveStep: (step: WizardStep) => void;
  updateData: (updater: (prev: ResumeData) => ResumeData) => void;
  setLanguage: (lang: LangType) => void;
  toggleTheme: () => void;
  setThemeMode: (mode: 'light' | 'dark') => void;

  // Drawer actions
  togglePreview: () => void;
  setIsPreviewOpen: (open: boolean) => void;
  togglePinned: () => void;
  setPreviewFormat: (format: 'desktop' | 'mobile') => void;
  setPreviewScale: (scale: number) => void;

  // Section items
  addExperience: () => void;
  updateExperience: (id: string, partial: Partial<ResumeData['experience'][0]>) => void;
  removeExperience: (id: string) => void;

  addProject: () => void;
  updateProject: (id: string, partial: Partial<ResumeData['projects'][0]>) => void;
  removeProject: (id: string) => void;

  addEducation: () => void;
  updateEducation: (id: string, partial: Partial<ResumeData['education'][0]>) => void;
  removeEducation: (id: string) => void;

  addHardSkill: (name: string) => void;
  removeHardSkill: (name: string) => void;
  addSoftSkill: (name: string) => void;
  removeSoftSkill: (name: string) => void;
  addLanguage: (name: string, level: ResumeData['skills']['languages'][0]['level']) => void;
  removeLanguage: (name: string) => void;

  resetToDefault: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      data: createInitialResume(),
      activeStep: 'personal',
      themeMode: 'light',
      saveState: 'saved',
      lastSavedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),

      isPreviewOpen: false,
      isPinned: false,
      previewFormat: 'desktop',
      previewScale: 0.65,

      setActiveStep: (step) => set({ activeStep: step }),

      updateData: (updater) => {
        set((state) => {
          const newData = updater(state.data);
          newData.updatedAt = new Date().toISOString();
          return {
            data: newData,
            saveState: 'saved',
            lastSavedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
        });
      },

      setLanguage: (lang) => {
        get().updateData((prev) => ({ ...prev, language: lang }));
      },

      toggleTheme: () => {
        const next = get().themeMode === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        set({ themeMode: next });
      },

      setThemeMode: (mode) => {
        document.documentElement.setAttribute('data-theme', mode);
        set({ themeMode: mode });
      },

      togglePreview: () => set((state) => ({ isPreviewOpen: !state.isPreviewOpen })),
      setIsPreviewOpen: (open) => set({ isPreviewOpen: open }),
      togglePinned: () => set((state) => ({ isPinned: !state.isPinned })),
      setPreviewFormat: (format) => set({ previewFormat: format }),
      setPreviewScale: (scale) => set({ previewScale: scale }),

      addExperience: () => {
        const newExp: ResumeData['experience'][0] = {
          id: crypto.randomUUID(),
          company: '',
          role: '',
          startDate: '2023-01',
          endDate: null,
          rawDescription: '',
          aiBullets: [],
          aiNotes: [],
          highlights: [],
          useAi: true,
        };
        get().updateData((prev) => ({
          ...prev,
          experience: [newExp, ...prev.experience],
        }));
      },

      updateExperience: (id, partial) => {
        get().updateData((prev) => ({
          ...prev,
          experience: prev.experience.map((item) =>
            item.id === id ? { ...item, ...partial } : item
          ),
        }));
      },

      removeExperience: (id) => {
        get().updateData((prev) => ({
          ...prev,
          experience: prev.experience.filter((item) => item.id !== id),
        }));
      },

      addProject: () => {
        const newProj: ResumeData['projects'][0] = {
          id: crypto.randomUUID(),
          name: '',
          link: '',
          rawDescription: '',
          aiBullets: [],
        };
        get().updateData((prev) => ({
          ...prev,
          projects: [...(prev.projects || []), newProj],
        }));
      },

      updateProject: (id, partial) => {
        get().updateData((prev) => ({
          ...prev,
          projects: (prev.projects || []).map((item) =>
            item.id === id ? { ...item, ...partial } : item
          ),
        }));
      },

      removeProject: (id) => {
        get().updateData((prev) => ({
          ...prev,
          projects: (prev.projects || []).filter((item) => item.id !== id),
        }));
      },

      addEducation: () => {
        const newEdu: ResumeData['education'][0] = {
          id: crypto.randomUUID(),
          institution: '',
          specialty: '',
          level: 'bachelor',
          graduationYear: 2022,
        };
        get().updateData((prev) => ({
          ...prev,
          education: [...prev.education, newEdu],
        }));
      },

      updateEducation: (id, partial) => {
        get().updateData((prev) => ({
          ...prev,
          education: prev.education.map((item) =>
            item.id === id ? { ...item, ...partial } : item
          ),
        }));
      },

      removeEducation: (id) => {
        get().updateData((prev) => ({
          ...prev,
          education: prev.education.filter((item) => item.id !== id),
        }));
      },

      addHardSkill: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        get().updateData((prev) => {
          if (prev.skills.hard.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
            return prev;
          }
          return {
            ...prev,
            skills: {
              ...prev.skills,
              hard: [...prev.skills.hard, { name: trimmed, level: 4 }],
            },
          };
        });
      },

      removeHardSkill: (name) => {
        get().updateData((prev) => ({
          ...prev,
          skills: {
            ...prev.skills,
            hard: prev.skills.hard.filter((s) => s.name !== name),
          },
        }));
      },

      addSoftSkill: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        get().updateData((prev) => {
          if (prev.skills.soft.includes(trimmed)) return prev;
          return {
            ...prev,
            skills: {
              ...prev.skills,
              soft: [...prev.skills.soft, trimmed],
            },
          };
        });
      },

      removeSoftSkill: (name) => {
        get().updateData((prev) => ({
          ...prev,
          skills: {
            ...prev.skills,
            soft: prev.skills.soft.filter((s) => s !== name),
          },
        }));
      },

      addLanguage: (name, level) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        get().updateData((prev) => ({
          ...prev,
          skills: {
            ...prev.skills,
            languages: [...prev.skills.languages, { name: trimmed, level }],
          },
        }));
      },

      removeLanguage: (name) => {
        get().updateData((prev) => ({
          ...prev,
          skills: {
            ...prev.skills,
            languages: prev.skills.languages.filter((l) => l.name !== name),
          },
        }));
      },

      resetToDefault: () => {
        set({ data: createInitialResume() });
      },
    }),
    {
      name: 'cv-builder-storage-v2',
      partialize: (state) => ({ data: state.data, themeMode: state.themeMode }),
    }
  )
);
