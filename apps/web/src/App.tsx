import React, { useState, useEffect } from 'react';
import { useResumeStore } from './store/resume';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Editor } from './pages/Editor';
import { PortfolioPage } from './pages/PortfolioPage';

export type AppView = 'home' | 'editor' | 'portfolio';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(() => {
    if (window.location.hash === '#portfolio') return 'portfolio';
    if (window.location.hash === '#editor') return 'editor';
    return 'home';
  });
  const [isExportOpen, setIsExportOpen] = useState(false);
  const { themeMode } = useResumeStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#portfolio') setCurrentView('portfolio');
      else if (window.location.hash === '#editor') setCurrentView('editor');
      else if (!window.location.hash || window.location.hash === '#home') setCurrentView('home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const changeView = (view: AppView) => {
    setCurrentView(view);
    window.location.hash = view === 'home' ? '' : view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#1A1816] text-[#1C1917] dark:text-[#F5F2ED] transition-colors selection:bg-[#F9ECE8]">
      {currentView !== 'portfolio' && (
        <Header
          isEditor={currentView === 'editor'}
          onOpenExport={() => setIsExportOpen(true)}
          onNavigateHome={() => changeView('home')}
          onNavigatePortfolio={() => changeView('portfolio')}
        />
      )}

      {currentView === 'home' && (
        <Home
          onStartEditing={() => changeView('editor')}
          onViewPortfolio={() => changeView('portfolio')}
        />
      )}

      {currentView === 'editor' && (
        <Editor
          onOpenExport={() => setIsExportOpen(true)}
          isExportOpen={isExportOpen}
          onCloseExport={() => setIsExportOpen(false)}
          onOpenPortfolioView={() => changeView('portfolio')}
        />
      )}

      {currentView === 'portfolio' && (
        <PortfolioPage onBackToEditor={() => changeView('editor')} />
      )}
    </div>
  );
};

export default App;
