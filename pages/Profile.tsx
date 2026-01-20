import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark min-h-screen">
      {/* TopAppBar */}
      <header className="sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between h-16">
          <button 
            onClick={() => navigate(-1)}
            className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">{t('partnerCenter')}</h2>
          <div className="flex size-10 items-center justify-center">
            <button className="relative flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white dark:border-background-dark"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {/* ProfileHeader */}
        <div className="relative w-full flex flex-col items-center pt-8 pb-6 px-4 bg-gradient-to-b from-white to-background-light dark:from-slate-800/50 dark:to-background-dark">
          {/* Abstract tech background decoration */}
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none opacity-50"></div>
          <div className="relative z-10 flex flex-col gap-4 items-center w-full">
            <div className="relative group">
              <div 
                className="bg-center bg-no-repeat bg-cover rounded-full h-28 w-28 ring-4 ring-white dark:ring-slate-700 shadow-lg object-cover" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuJP-V9iKOmrD9jjQ2OjZDfWi__cX1FMNuW_ya-SdC1Ej2Yjbk6YzclovMsHcv6eupkMrkmI3k6vx9nRvW6X9C6DFxxf5iui4hBwCZA77Pp0sLJZaGLnwlwgZcEMDUjguvPt-xDuXbf3iioEBh5paYMBzbU-H-DZtnZe-MMcyuazHT7oAdtvH89duzcn1pSv8B37hlBYaOJjueNBCSqUCgWkLtrjAF-fsoAR9nBWr5rFQSG7zVzJ3AEG1fLqA-U_qEeDXYpylAyca-")' }}
              >
              </div>
              <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full ring-2 ring-white dark:ring-background-dark flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[16px]">verified</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <h1 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight tracking-tight text-center">Alex Chen</h1>
              <p className="text-primary text-sm font-medium leading-normal text-center mt-1">{t('role')}</p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-mono border border-slate-200 dark:border-slate-700">
                <span>ID: 894-22-B</span>
                <span className="material-symbols-outlined text-[14px]">content_copy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Dashboard (HUD) */}
        <div className="px-4 pb-2">
          <div className="flex gap-3">
            {/* Partnership Level Card */}
            <div className="flex-1 flex flex-col justify-between p-4 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[64px] text-primary">military_tech</span>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{t('status')}</p>
                <p className="text-slate-900 dark:text-white text-xl font-bold mt-1">{t('platinum')}</p>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-blue-400 w-[95%]"></div>
                </div>
                <span className="text-xs font-bold text-primary whitespace-nowrap">{t('top5')}</span>
              </div>
            </div>

            {/* Cases Solved Card */}
            <div className="flex-1 flex flex-col justify-between p-4 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[64px] text-green-500">check_circle</span>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{t('solvedCases')}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <p className="text-slate-900 dark:text-white text-xl font-bold">142</p>
                  <span className="text-[10px] font-bold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center">
                    <span className="material-symbols-outlined text-[10px] mr-0.5">trending_up</span>12%
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs text-slate-400 dark:text-slate-500">{t('sinceLastMonth')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* New Info Center */}
        <div className="pt-6 pb-2 px-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">{t('newInfoCenter')}</h3>
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">3 {t('new')}</span>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* List Item 1 */}
            <div className="flex items-start gap-4 p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer group">
              <div className="flex-shrink-0 size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="text-slate-900 dark:text-white text-sm font-semibold truncate pr-2">Q3 K12 Market Analysis</p>
                  <div className="size-2 rounded-full bg-primary mt-1.5 shrink-0"></div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 line-clamp-2">Comprehensive report on summer buying trends and AI adoption in public schools. Available for download.</p>
                <p className="text-slate-400 dark:text-slate-500 text-[10px] mt-2">2 hours ago</p>
              </div>
            </div>
            {/* List Item 2 */}
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer group">
              <div className="flex-shrink-0 size-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 flex items-center justify-center group-hover:bg-orange-100 dark:group-hover:bg-orange-900/40 transition-colors">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="text-slate-900 dark:text-white text-sm font-semibold truncate pr-2">Competitor Alert: EduTech X</p>
                  <div className="size-2 rounded-full bg-primary mt-1.5 shrink-0"></div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 line-clamp-2">New pricing structure released by main competitor in the North region.</p>
                <p className="text-slate-400 dark:text-slate-500 text-[10px] mt-2">Yesterday</p>
              </div>
            </div>
            <button className="w-full py-2.5 text-center text-xs font-medium text-primary hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              {t('viewNotifications')}
            </button>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="px-4 py-4 grid grid-cols-2 gap-3">
          <button className="flex flex-col items-center justify-center gap-3 p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="size-12 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">cloud_download</span>
            </div>
            <span className="text-slate-900 dark:text-white text-sm font-medium">{t('actionDownloads')}</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-3 p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="size-12 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">groups</span>
            </div>
            <span className="text-slate-900 dark:text-white text-sm font-medium">{t('actionCollab')}</span>
          </button>
          <button 
             onClick={() => navigate('/settings')}
             className="flex flex-col items-center justify-center gap-3 p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.98]"
          >
            <div className="size-12 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">settings</span>
            </div>
            <span className="text-slate-900 dark:text-white text-sm font-medium">{t('actionSettings')}</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-3 p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="size-12 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">help</span>
            </div>
            <span className="text-slate-900 dark:text-white text-sm font-medium">{t('actionSupport')}</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Profile;