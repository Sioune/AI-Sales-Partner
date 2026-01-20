import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="absolute bottom-0 w-full bg-white/95 dark:bg-[#1c2630]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-50 pb-5 pt-3 px-6 max-w-md mx-auto">
      <div className="flex justify-between items-center">
        <button 
          onClick={() => navigate('/')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/') ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-[26px] ${isActive('/') ? 'icon-filled' : ''}`}>home</span>
          <span className="text-[10px] font-medium">{t('navHome')}</span>
        </button>

        <button 
          onClick={() => navigate('/chat')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/chat') ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-[26px] ${isActive('/chat') ? 'icon-filled' : ''}`}>chat_bubble</span>
          <span className="text-[10px] font-medium">{t('navChat')}</span>
        </button>

        <button 
          onClick={() => navigate('/materials')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/materials') ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-[26px] ${isActive('/materials') ? 'icon-filled' : ''}`}>folder</span>
          <span className="text-[10px] font-medium">{t('navLibrary')}</span>
        </button>

        <button 
          onClick={() => navigate('/profile')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-[26px] ${isActive('/profile') ? 'icon-filled' : ''}`}>person</span>
          <span className="text-[10px] font-medium">{t('navProfile')}</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;