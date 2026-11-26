import React from 'react';
import { useResumeStore } from '../store/resume';
import { LangType } from '@cv/shared';
import { Eye, Download, Sun, Moon, ArrowLeft, Globe } from 'lucide-react';

interface HeaderProps {
  onOpenExport: () => void;
  onNavigateHome: () => void;
  onNavigatePortfolio?: () => void;
  isEditor?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenExport,
  onNavigateHome,
  onNavigatePortfolio,
  isEditor = true,
}) => {
  const {
    data,
    lastSavedTime,
    themeMode,
    toggleTheme,
    isPreviewOpen,
    togglePreview,
    setLanguage,
  } = useResumeStore();

  return (
    <header className="h-12 border-b border-[#E7E2DA] dark:border-[#332F2B] bg-[#FAF8F5] dark:bg-[#1A1816] px-3 sm:px-4 flex items-center justify-between sticky top-0 z-40 transition-colors w-full overflow-hidden">
      {/* Left: Brand & Status */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
        {isEditor && (
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 px-2 py-1 rounded-xs text-xs text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/50 dark:hover:bg-stone-800 transition-colors shrink-0 cursor-pointer"
            title="Вернуться на главную"
          >
            <ArrowLeft size={15} />
            <span className="hidden md:inline font-medium">Лендинг</span>
          </button>
        )}

        <div className="flex items-center gap-2 min-w-0">
          <div className="w-5 h-5 rounded-xs bg-[#C05638] flex items-center justify-center text-white text-[10px] font-bold shrink-0">
            CV
          </div>
          <span className="font-editorial text-sm font-semibold tracking-tight text-stone-900 dark:text-stone-100 truncate">
            {isEditor ? `${data.personal.fullName || 'Новое резюме'}` : 'CV Builder'}
          </span>
          {isEditor && data.personal.position && (
            <span className="hidden xl:inline text-xs text-stone-400 font-normal truncate max-w-[200px]">
              · {data.personal.position}
            </span>
          )}
        </div>
      </div>

      {/* Center: Save state in Geist Mono */}
      {isEditor && (
        <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
          <span>Сохранено в {lastSavedTime}</span>
        </div>
      )}

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Language Switcher */}
        <div className="flex items-center border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs text-[11px] font-mono overflow-hidden">
          {(['ru', 'uz', 'en'] as LangType[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-1.5 sm:px-2 py-1 uppercase transition-colors cursor-pointer ${
                data.language === lang
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-xs border border-[#E7E2DA] dark:border-[#332F2B] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
          title="Сменить тему"
        >
          {themeMode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {isEditor && (
          <>
            {/* View Standalone Portfolio Page Button */}
            {onNavigatePortfolio && (
              <button
                onClick={onNavigatePortfolio}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xs text-xs font-medium border border-stone-300 dark:border-stone-700 hover:border-[#C05638] dark:hover:border-[#C05638] text-stone-700 dark:text-stone-300 transition-colors cursor-pointer"
                title="Открыть интерактивный сайт-портфолио"
              >
                <Globe size={13} className="text-[#C05638]" />
                <span className="hidden sm:inline">Сайт-портфолио</span>
              </button>
            )}

            {/* Drawer Preview Button */}
            <button
              onClick={togglePreview}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xs text-xs font-medium border transition-colors cursor-pointer ${
                isPreviewOpen
                  ? 'border-[#C05638] bg-[#F9ECE8] dark:bg-[#2C1A15] text-[#C05638]'
                  : 'border-[#E7E2DA] dark:border-[#332F2B] text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Eye size={14} />
              <span className="hidden sm:inline">Превью</span>
              <span className="text-[10px] font-mono opacity-60">(A4)</span>
            </button>

            {/* Export Button */}
            <button
              onClick={onOpenExport}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xs text-xs font-semibold bg-[#C05638] hover:bg-[#9E422A] text-white shadow-xs transition-colors cursor-pointer"
            >
              <Download size={14} />
              <span className="hidden xs:inline">Скачать</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
};
