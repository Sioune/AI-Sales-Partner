import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Home from './pages/Home';
import Chat from './pages/Chat';
import KnowledgeBase from './pages/KnowledgeBase';
import ExpertSupport from './pages/ExpertSupport';
import Profile from './pages/Profile';
import MaterialLibrary from './pages/MaterialLibrary';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const location = useLocation();
  const hideNavPaths = ['/chat', '/settings'];
  const showNav = !hideNavPaths.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl relative overflow-hidden">
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
          <Route path="/support" element={<ExpertSupport />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/materials" element={<MaterialLibrary />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {showNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;