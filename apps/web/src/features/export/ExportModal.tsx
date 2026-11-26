import React, { useState } from 'react';
import { useResumeStore } from '../../store/resume';
import { exportResumeAsImage, exportResumeAsPrintPdf } from '../../lib/pdfExport';
import { downloadStandalonePortfolio } from '../../lib/htmlExport';
import { X, Monitor, Smartphone, FileText, Code, Check, Loader2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPortfolioView?: () => void;
}

type ExportFormat = 'pdf-desktop' | 'pdf-mobile' | 'png' | 'html';

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, onOpenPortfolioView }) => {
  const { data } = useResumeStore();
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('pdf-desktop');
  const [isExporting, setIsExporting] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setIsExporting(true);
    setScanProgress(10);

    const interval = setInterval(() => {
      setScanProgress((p) => {
        if (p >= 90) {
          clearInterval(interval);
          return 90;
        }
        return p + 25;
      });
    }, 150);

    try {
      if (selectedFormat === 'html') {
        setTimeout(() => {
          clearInterval(interval);
          setScanProgress(100);
          downloadStandalonePortfolio(data);
          setIsExporting(false);
          onClose();
        }, 500);
      } else if (selectedFormat === 'pdf-desktop') {
        setTimeout(() => {
          clearInterval(interval);
          setScanProgress(100);
          exportResumeAsPrintPdf();
          setIsExporting(false);
          onClose();
        }, 700);
      } else {
        await exportResumeAsImage(
          'resume-printable-doc',
          data.personal.fullName,
          data.personal.position,
          selectedFormat === 'pdf-mobile' ? 'mobile' : 'desktop'
        );
        clearInterval(interval);
        setScanProgress(100);
        setTimeout(() => {
          setIsExporting(false);
          onClose();
        }, 400);
      }
    } catch (err) {
      clearInterval(interval);
      setIsExporting(false);
      alert('Ошибка при формировании документа. Попробуйте еще раз.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-none">
      <div className="w-full max-w-md bg-white dark:bg-[#1E1C19] border border-[#E7E2DA] dark:border-[#332F2B] rounded-xs shadow-2xl p-6 relative overflow-hidden">
        {/* Laser scan line during export */}
        {isExporting && (
          <div
            className="absolute left-0 right-0 h-0.5 bg-[#C05638] shadow-[0_0_8px_#C05638] transition-all duration-300 pointer-events-none"
            style={{ top: `${scanProgress}%` }}
          />
        )}

        {/* Modal Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <h2 className="font-editorial text-xl font-bold text-stone-900 dark:text-stone-100">
              Экспорт и публикация
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Выберите формат документа или автономного сайта.
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={isExporting}
            className="p-1 text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer disabled:opacity-50"
          >
            <X size={16} />
          </button>
        </div>

        {/* Format Options */}
        <div className="space-y-2.5 mb-6">
          {/* Option 1: Standalone HTML Website */}
          <button
            onClick={() => setSelectedFormat('html')}
            className={`w-full flex items-center justify-between p-3 rounded-xs border text-left transition-all cursor-pointer ${
              selectedFormat === 'html'
                ? 'border-[#C05638] bg-[#F9ECE8]/40 dark:bg-[#2C1A15]/40 ring-1 ring-[#C05638]'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xs bg-[#F9ECE8] dark:bg-[#2C1A15] flex items-center justify-center text-[#C05638]">
                <Code size={16} />
              </div>
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                  <span>Сайт-портфолио (HTML)</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#C05638]/10 text-[#C05638] rounded-xs font-bold">
                    NEW
                  </span>
                </div>
                <div className="text-[11px] text-stone-500">Автономный файл со стилями для хостинга или GitHub Pages</div>
              </div>
            </div>
            {selectedFormat === 'html' && <Check size={16} className="text-[#C05638]" />}
          </button>

          {/* Option 2: Desktop PDF */}
          <button
            onClick={() => setSelectedFormat('pdf-desktop')}
            className={`w-full flex items-center justify-between p-3 rounded-xs border text-left transition-all cursor-pointer ${
              selectedFormat === 'pdf-desktop'
                ? 'border-[#C05638] bg-[#F9ECE8]/30 dark:bg-[#2C1A15]/30 ring-1 ring-[#C05638]'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xs bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300">
                <Monitor size={16} />
              </div>
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  Для компьютера (Резюме)
                </div>
                <div className="text-[11px] text-stone-500">PDF · A4 для отправки эйчарам и печати</div>
              </div>
            </div>
            {selectedFormat === 'pdf-desktop' && <Check size={16} className="text-[#C05638]" />}
          </button>

          {/* Option 3: Mobile PDF */}
          <button
            onClick={() => setSelectedFormat('pdf-mobile')}
            className={`w-full flex items-center justify-between p-3 rounded-xs border text-left transition-all cursor-pointer ${
              selectedFormat === 'pdf-mobile'
                ? 'border-[#C05638] bg-[#F9ECE8]/30 dark:bg-[#2C1A15]/30 ring-1 ring-[#C05638]'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xs bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300">
                <Smartphone size={16} />
              </div>
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  Для смартфона
                </div>
                <div className="text-[11px] text-stone-500">Узкий вертикальный свиток для мессенджеров</div>
              </div>
            </div>
            {selectedFormat === 'pdf-mobile' && <Check size={16} className="text-[#C05638]" />}
          </button>

          {/* Option 4: PNG */}
          <button
            onClick={() => setSelectedFormat('png')}
            className={`w-full flex items-center justify-between p-3 rounded-xs border text-left transition-all cursor-pointer ${
              selectedFormat === 'png'
                ? 'border-[#C05638] bg-[#F9ECE8]/30 dark:bg-[#2C1A15]/30 ring-1 ring-[#C05638]'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xs bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300">
                <FileText size={16} />
              </div>
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  Картинка высокой четкости
                </div>
                <div className="text-[11px] text-stone-500">PNG · 1080 px без потери качества</div>
              </div>
            </div>
            {selectedFormat === 'png' && <Check size={16} className="text-[#C05638]" />}
          </button>
        </div>

        {/* Submit */}
        <div className="flex justify-between items-center pt-3 border-t border-stone-200 dark:border-stone-800">
          {onOpenPortfolioView ? (
            <button
              onClick={() => {
                onClose();
                onOpenPortfolioView();
              }}
              className="text-xs text-[#C05638] hover:underline font-medium cursor-pointer"
            >
              Открыть страницу в браузере →
            </button>
          ) : (
            <div></div>
          )}

          <div className="flex gap-2">
            <button
              onClick={onClose}
              disabled={isExporting}
              className="px-3 py-1.5 text-xs text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 cursor-pointer"
            >
              Отмена
            </button>
            <button
              onClick={handleDownload}
              disabled={isExporting}
              className="flex items-center gap-2 px-4 py-1.5 rounded-xs text-xs font-semibold bg-[#C05638] hover:bg-[#9E422A] text-white shadow-xs cursor-pointer disabled:opacity-50"
            >
              {isExporting ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Формируем файл...</span>
                </>
              ) : (
                <span>Скачать {selectedFormat === 'html' ? 'HTML-сайт' : 'документ'}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
