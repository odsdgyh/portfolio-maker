import React, { useDeferredValue } from 'react';
import { useResumeStore } from '../../store/resume';
import { ResumeRenderer } from '@cv/templates';
import { X, Smartphone, Monitor, Pin, PinOff, ZoomIn, ZoomOut, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PreviewDrawerProps {
  onOpenExport: () => void;
}

export const PreviewDrawer: React.FC<PreviewDrawerProps> = ({ onOpenExport }) => {
  const {
    data,
    isPreviewOpen,
    setIsPreviewOpen,
    isPinned,
    togglePinned,
    previewFormat,
    setPreviewFormat,
    previewScale,
    setPreviewScale,
  } = useResumeStore();

  const deferredData = useDeferredValue(data);

  if (!isPreviewOpen && !isPinned) return null;

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 30, mass: 1 }}
        className={`fixed top-12 right-0 bottom-0 z-30 bg-[#F3EFEA] dark:bg-[#121110] border-l border-[#E7E2DA] dark:border-[#332F2B] flex flex-col shadow-2xl transition-all ${
          isPinned ? 'w-[580px] xl:w-[680px]' : 'w-full sm:w-[580px] xl:w-[680px]'
        }`}
      >
        {/* Drawer Toolbar */}
        <div className="h-11 px-4 border-b border-[#E7E2DA] dark:border-[#332F2B] bg-[#FAF8F5] dark:bg-[#1A1816] flex items-center justify-between shrink-0">
          {/* Format Toggle */}
          <div className="flex items-center border border-stone-200 dark:border-stone-800 rounded-xs overflow-hidden text-xs">
            <button
              onClick={() => {
                setPreviewFormat('desktop');
                setPreviewScale(0.65);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 transition-colors cursor-pointer ${
                previewFormat === 'desktop'
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Monitor size={13} />
              <span>A4 (ПК)</span>
            </button>
            <button
              onClick={() => {
                setPreviewFormat('mobile');
                setPreviewScale(1);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 transition-colors cursor-pointer ${
                previewFormat === 'mobile'
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Smartphone size={13} />
              <span>Телефон</span>
            </button>
          </div>

          {/* Scale controls */}
          {previewFormat === 'desktop' && (
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-stone-500">
              <button
                onClick={() => setPreviewScale(Math.max(0.5, Number((previewScale - 0.05).toFixed(2))))}
                className="p-1 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
                title="Уменьшить"
              >
                <ZoomOut size={13} />
              </button>
              <span className="w-10 text-center">{Math.round(previewScale * 100)}%</span>
              <button
                onClick={() => setPreviewScale(Math.min(1.2, Number((previewScale + 0.05).toFixed(2))))}
                className="p-1 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
                title="Увеличить"
              >
                <ZoomIn size={13} />
              </button>
              <button
                onClick={() => setPreviewScale(0.65)}
                className={`px-1.5 py-0.5 rounded-xs border text-[10px] cursor-pointer ${
                  previewScale === 0.65
                    ? 'border-[#C05638] text-[#C05638]'
                    : 'border-stone-300 dark:border-stone-700 hover:text-stone-900'
                }`}
              >
                По ширине
              </button>
            </div>
          )}

          {/* Pin & Close */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenExport}
              className="flex items-center gap-1 px-2.5 py-1 rounded-xs text-xs bg-[#C05638] text-white hover:bg-[#9E422A] cursor-pointer"
            >
              <Download size={13} />
              <span>Экспорт</span>
            </button>

            <button
              onClick={togglePinned}
              className={`hidden xl:inline-flex p-1.5 rounded-xs border text-stone-600 dark:text-stone-400 cursor-pointer ${
                isPinned ? 'border-[#C05638] text-[#C05638]' : 'border-transparent hover:border-stone-300'
              }`}
              title={isPinned ? 'Открепить превью' : 'Закрепить превью (Split View)'}
            >
              {isPinned ? <PinOff size={14} /> : <Pin size={14} />}
            </button>

            {!isPinned && (
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="p-1.5 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
                title="Закрыть превью"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Document Canvas with Centered Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start">
          <ResumeRenderer
            data={deferredData}
            format={previewFormat}
            scale={previewFormat === 'desktop' ? previewScale : 1}
          />
        </div>
      </motion.aside>
    </AnimatePresence>
  );
};
