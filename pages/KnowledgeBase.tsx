import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const KnowledgeBase: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-20">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="w-10">
            {/* Placeholder */}
          </div>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1">{t('kbTitle')}</h1>
          <div className="w-10 flex justify-end">
            <button className="flex items-center justify-center rounded-full p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
            </button>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="px-4 pb-3">
          <label className="relative flex items-center w-full group">
            <span className="absolute left-4 text-primary dark:text-primary/80 group-focus-within:text-primary">
              <span className="material-symbols-outlined text-[24px]">search</span>
            </span>
            <input 
              className="w-full h-12 rounded-xl bg-white dark:bg-slate-800 border-none pl-12 pr-4 shadow-sm text-base placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 outline-none" 
              type="text" 
              placeholder={t('searchKb')}
            />
          </label>
        </div>

        {/* Quick Access Chips */}
        <div className="px-4 pb-3 overflow-x-auto no-scrollbar">
          <div className="flex gap-2">
            <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-full bg-primary text-white px-4 hover:bg-primary/90 transition-colors">
              <span className="text-sm font-medium">{t('chipAll')}</span>
            </button>
            <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span className="text-sm font-medium">{t('chipRecent')}</span>
            </button>
            <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span className="text-sm font-medium">{t('chipTrending')}</span>
            </button>
            <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span className="text-sm font-medium">{t('chipFavorites')}</span>
            </button>
            <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span className="text-sm font-medium">{t('chipUpdates')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full max-w-3xl mx-auto">
        {/* Section 1: Policy News */}
        <section className="pt-6">
          <div className="flex items-center justify-between px-4 pb-3">
            <h3 className="text-lg font-bold">{t('sectionPolicy')}</h3>
            <button className="text-sm font-medium text-primary hover:text-primary/80">{t('seeAll')}</button>
          </div>
          <div className="grid grid-cols-2 gap-3 px-4">
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-[24px]">gavel</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Gov Regulations</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">24 new articles</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-[24px]">monetization_on</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Funding Updates</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">12 active grants</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-[24px]">verified</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Compliance</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">8 docs updated</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-[24px]">history_edu</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Grant Info</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Applications open</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Product Specs */}
        <section className="pt-6">
          <div className="flex items-center justify-between px-4 pb-3">
            <h3 className="text-lg font-bold">{t('sectionSpecs')}</h3>
            <button className="text-sm font-medium text-primary hover:text-primary/80">{t('seeAll')}</button>
          </div>
          <div className="grid grid-cols-2 gap-3 px-4">
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <span className="material-symbols-outlined text-[24px]">devices</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Hardware</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Latest models</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <span className="material-symbols-outlined text-[24px]">apps</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Software</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">v4.2 Features</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <span className="material-symbols-outlined text-[24px]">integration_instructions</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Integration</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">LMS Guides</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined text-[24px]">help</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Technical FAQ</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Common issues</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Case Studies */}
        <section className="pt-6">
          <div className="flex items-center justify-between px-4 pb-3">
            <h3 className="text-lg font-bold">{t('sectionCases')}</h3>
          </div>
          <div className="grid grid-cols-1 gap-3 px-4 pb-4">
            <div className="flex items-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2SkdGConHBEyccxZPEcthlFjx7Ltno5Z8GAMphICoT8C_oKsMkhC6TpLUDqnIqYNg4ODZDv33bcHuTrHVE6_Hz93UJkSwJm7ErcIwTdURAZIcDXBR-XD9gS2RRR7LsQvvWzFq_e1vaQXU9f4EWPdmXHWl2atS3Kh5pnmVaQP8dWoFYrYVaOozW_4-pOjYJQ4COj4B1cdCW0-bl0-JIP2K3-1ca1uA1oFSiXwKlBOaU8RUqdzwwL1syq07z4jGSJYnXBDCfpBP9Q3N" alt="Classroom" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Large Urban Districts</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">Implementing AI across 50+ schools in Chicago.</p>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUutC-2yiKxTlUGqeVcr6-RKiJmYOhaS2PJdeLpuOSqLzcVZ3d_ujnBFm_jMXz8lB4GC1wkByPWlUDW2bzdvIae45o7JCS6EFNN_cw1_pvzMo-7ly-Eoi7kKo0BfieL2beSmmzdPuw1191op8zdjm2xzTMZL_wTJix0sTMDFxbGbg7E46JcRE0c56u7dkrYjMnk6MVJOWdILQNQRPUqC7TYfCQCARtiXBOck6QQHX-UJhwtid6PO122Qp-7WZg6NMO93Y9z9EUBjjF" alt="School" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Rural Connectivity</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">Overcoming bandwidth issues in remote areas.</p>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
          </div>
        </section>

        {/* Section 4: Competitive Analysis */}
        <section className="pt-2 pb-6">
          <div className="flex items-center justify-between px-4 pb-3">
            <h3 className="text-lg font-bold">{t('sectionIntel')}</h3>
          </div>
          <div className="grid grid-cols-2 gap-3 px-4">
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <span className="material-symbols-outlined text-[24px]">swords</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Battle Cards</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Vs. Top 3 Rivals</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <span className="material-symbols-outlined text-[24px]">analytics</span>
              </div>
              <div>
                <h4 className="text-base font-bold leading-tight mb-1">Win/Loss</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Q3 Analysis</p>
              </div>
            </div>
          </div>
        </section>
        <div className="h-8"></div>
      </main>
    </div>
  );
};

export default KnowledgeBase;