import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaqItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  const faqItems: FaqItem[] = [
    { id: '1', title: t('faq1'), category: 'Pricing & Licensing', icon: 'currency_exchange' },
    { id: '2', title: t('faq2'), category: 'Compliance', icon: 'school' },
    { id: '3', title: t('faq3'), category: 'Legal', icon: 'security' },
    { id: '4', title: t('faq4'), category: 'Technical', icon: 'integration_instructions' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/chat', { state: { initialMessage: searchQuery } });
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header Section */}
      <header className="flex items-center justify-between px-6 pt-8 pb-4 bg-background-light dark:bg-background-dark sticky top-0 z-10">
        <div className="flex-1">
          <p className="text-primary font-medium text-sm mb-1 tracking-wide uppercase">{t('partnerPortal')}</p>
          <h2 className="text-[#0d141b] dark:text-white text-2xl font-bold leading-tight tracking-tight">{t('goodMorning')}</h2>
        </div>
        <div 
          onClick={() => navigate('/profile')}
          className="flex items-center justify-end cursor-pointer"
        >
          <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm relative">
            <img 
              className="h-full w-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmM_CF0X4mCmX68ZbdLj94jferv2A1dHnF3kHcEdWP0UJrC0pInzq44zP2CRKFO0KwZuF6tTQzj2W26oZCZ2V6kCXNRbKtMvKks7QC4hvoVklWY-dbcdf7v9KeqLXPDVuDv8wM-9IFQme6SfA9bIkM1ZyWY4w64x10SfpZaPPpuiTBVb9CqUw-ovrtNvyg-zaDz7gHbPWmBeUjhb-qep-jr7MYTxfZwfFBj1PMu3cwXCeJVAp2C118Gb_LH83cinT4Xonu_5F4jUhg"
              alt="Profile"
            />
          </div>
        </div>
      </header>

      {/* Greeting Subtext */}
      <div className="px-6 pb-6">
        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">{t('helpPrompt')}</p>
      </div>

      {/* Search Bar */}
      <div className="px-6 pb-6">
        <form onSubmit={handleSearch} className="flex flex-col w-full h-14 relative group cursor-text">
          <div className="flex w-full flex-1 items-center rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-slate-200 dark:border-slate-700 transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden">
            <div className="flex items-center justify-center pl-4 pr-2 text-primary">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="flex w-full flex-1 h-full bg-transparent border-none focus:ring-0 text-[#0d141b] dark:text-white placeholder:text-slate-400 px-2 text-base font-normal outline-none" 
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="button" className="mr-2 p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">mic</span>
            </button>
          </div>
        </form>
      </div>

      {/* Quick Access Grid */}
      <div className="px-6 pb-2">
        <div className="grid grid-cols-2 gap-4">
          {/* AI Chat */}
          <button 
            onClick={() => navigate('/chat')}
            className="relative flex flex-col items-start justify-between h-40 p-4 rounded-2xl bg-primary text-white overflow-hidden shadow-lg shadow-blue-500/20 group transition-transform active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-600 z-0"></div>
            <div className="absolute -right-4 -bottom-4 opacity-20 rotate-[-15deg]">
              <span className="material-symbols-outlined text-[100px]">smart_toy</span>
            </div>
            <div className="relative z-10 bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <span className="material-symbols-outlined text-white">spark</span>
            </div>
            <div className="relative z-10 text-left">
              <p className="font-bold text-lg leading-tight whitespace-pre-wrap">{t('aiChat')}</p>
            </div>
          </button>

          {/* Document Library */}
          <button 
            onClick={() => navigate('/materials')}
            className="relative flex flex-col items-start justify-between h-40 p-4 rounded-2xl bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 shadow-sm transition-transform active:scale-95"
          >
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">folder_open</span>
            </div>
            <div className="text-left w-full">
              <p className="text-[#0d141b] dark:text-white font-bold text-lg leading-tight whitespace-pre-wrap">{t('docLibrary')}</p>
              <p className="text-slate-400 text-xs mt-1">12 new files</p>
            </div>
          </button>

          {/* Support Ticket */}
          <button 
            onClick={() => navigate('/support')}
            className="relative flex flex-col items-start justify-between h-40 p-4 rounded-2xl bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 shadow-sm transition-transform active:scale-95"
          >
            <div className="bg-orange-50 dark:bg-orange-900/20 p-2 rounded-lg text-orange-500">
              <span className="material-symbols-outlined">confirmation_number</span>
            </div>
            <div className="text-left w-full">
              <p className="text-[#0d141b] dark:text-white font-bold text-lg leading-tight whitespace-pre-wrap">{t('supportTicket')}</p>
            </div>
          </button>

          {/* Latest Updates */}
          <button 
            onClick={() => navigate('/analytics')}
            className="relative flex flex-col items-start justify-between h-40 p-4 rounded-2xl bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 shadow-sm transition-transform active:scale-95"
          >
            <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg text-purple-500">
              <span className="material-symbols-outlined">campaign</span>
            </div>
            <div className="text-left w-full">
              <p className="text-[#0d141b] dark:text-white font-bold text-lg leading-tight whitespace-pre-wrap">{t('latestUpdates')}</p>
              <div className="flex items-center mt-1">
                <div className="h-2 w-2 rounded-full bg-red-500 mr-1"></div>
                <p className="text-slate-400 text-xs">{t('urgent')}</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Hot FAQ Topics Section */}
      <div className="px-6 pt-6 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight">{t('hotFaq')}</h3>
          <button onClick={() => navigate('/knowledge')} className="text-primary text-sm font-semibold hover:underline">{t('viewAll')}</button>
        </div>
        <div className="flex flex-col gap-3">
          {faqItems.map((item) => (
            <div key={item.id} onClick={() => navigate('/chat', { state: { initialMessage: item.title } })} className="group flex items-center justify-between bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm active:bg-slate-50 dark:active:bg-slate-800 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                </div>
                <div>
                  <p className="text-[#0d141b] dark:text-white font-medium text-base">{item.title}</p>
                  <p className="text-slate-400 text-xs">{item.category}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;