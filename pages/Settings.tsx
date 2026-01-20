import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../utils/translations';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const [autoDetect, setAutoDetect] = useState(false);

  const handleAutoToggle = () => {
    setAutoDetect(!autoDetect);
    // Logic for auto-detect would go here in a real app
  };

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    if (autoDetect) {
        setAutoDetect(false);
    }
  };

  return (
    <div className="bg-[#f2f2f7] dark:bg-black font-display antialiased transition-colors duration-200 min-h-screen">
      <div className="relative mx-auto flex h-full min-h-screen w-full max-w-md flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-10 flex w-full items-center justify-between bg-white/80 dark:bg-[#1c1c1e]/80 px-4 py-3 backdrop-blur-md transition-colors">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-primary active:opacity-70 group"
          >
            <span className="material-symbols-outlined -ml-1 text-[28px] font-medium">chevron_left</span>
            <span className="text-[17px] font-normal leading-tight ml-[-4px]">{t('back')}</span>
          </button>
          <h1 className="absolute left-1/2 -translate-x-1/2 text-[17px] font-semibold text-black dark:text-white">{t('settingsTitle')}</h1>
          <div className="w-10"></div> 
        </header>

        {/* Main Content Area */}
        <main className="flex-1 px-4 pt-6 pb-12">
          {/* Section 1: Auto-Detect */}
          <div className="mb-6">
            <div className="overflow-hidden rounded-xl bg-white dark:bg-[#1c1c1e] transition-colors">
              <div className="flex items-center justify-between px-4 py-3.5">
                <div className="flex flex-col pr-4">
                  <span className="text-[17px] font-normal text-black dark:text-white">{t('autoDetect')}</span>
                  <span className="text-[13px] text-gray-500 dark:text-gray-400">{t('autoDetectSub')}</span>
                </div>
                <div 
                    onClick={handleAutoToggle}
                    className={`relative inline-block w-[51px] h-[31px] shrink-0 align-middle select-none rounded-full transition-colors duration-200 ease-in-out cursor-pointer ${autoDetect ? 'bg-[#137fec]' : 'bg-gray-200 dark:bg-[#39393d]'}`}
                >
                  <div className={`absolute top-[2px] left-[2px] block h-[27px] w-[27px] rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${autoDetect ? 'translate-x-full left-[-2px]' : ''}`}></div>
                </div>
              </div>
            </div>
            <p className="mt-2 px-4 text-[13px] leading-normal text-gray-500 dark:text-[#8e8e93]">
              {t('autoDetectDesc')}<br/>
              {t('autoDetectDescZh')}
            </p>
          </div>

          {/* Section 2: Manual Selection */}
          <div className="mb-6">
            <div className="overflow-hidden rounded-xl bg-white dark:bg-[#1c1c1e] transition-colors divide-y divide-[#c6c6c8] dark:divide-[#38383a]">
              {/* English Option */}
              <div 
                onClick={() => handleLanguageSelect('en')}
                className="relative flex cursor-pointer items-center justify-between px-4 py-3.5 active:bg-gray-100 dark:active:bg-[#2c2c2e] transition-colors group"
              >
                <div className="flex flex-col">
                  <span className="text-[17px] font-normal text-black dark:text-white">{t('manualEn')}</span>
                </div>
                {language === 'en' && !autoDetect && (
                    <span className="material-symbols-outlined text-primary text-[20px] font-bold">check</span>
                )}
              </div>
              
              {/* Chinese Option */}
              <div 
                onClick={() => handleLanguageSelect('zh')}
                className="relative flex cursor-pointer items-center justify-between px-4 py-3.5 active:bg-gray-100 dark:active:bg-[#2c2c2e] transition-colors group"
              >
                <div className="flex flex-col">
                  <span className="text-[17px] font-normal text-black dark:text-white">{t('manualZh')}</span>
                  <span className="text-[13px] text-gray-500 dark:text-gray-400">{t('manualZhSub')}</span>
                </div>
                {language === 'zh' && !autoDetect && (
                    <span className="material-symbols-outlined text-primary text-[20px] font-bold">check</span>
                )}
              </div>
            </div>
            <p className="mt-2 px-4 text-center text-[13px] leading-normal text-gray-500 dark:text-[#8e8e93]">
              {t('changesEffect')} <br/> {t('changesEffectZh')}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;