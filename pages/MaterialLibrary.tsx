import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Material } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const MaterialLibrary: React.FC = () => {
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  const materials: Material[] = [
    { id: '1', title: 'K12 AI Math Tutor Solution v2.4', type: 'PPTX', size: '14.5 MB', date: 'Oct 24, 2023', isFavorite: true },
    { id: '2', title: 'Classroom Interaction Demo', type: 'MP4', size: '45.2 MB', date: 'Oct 22, 2023', isFavorite: true },
    { id: '3', title: 'Case Study: Shenzhen High School', type: 'PDF', size: '2.1 MB', date: 'Oct 20, 2023' },
    { id: '4', title: 'Sales Script - Objection Handling', type: 'DOCX', size: '500 KB', date: 'Oct 18, 2023' },
    { id: '5', title: 'Q4 Product Catalog', type: 'PDF', size: '8.4 MB', date: 'Oct 15, 2023' },
    { id: '6', title: 'Technical Specs - Server V4', type: 'PDF', size: '1.2 MB', date: 'Oct 10, 2023' },
    { id: '7', title: 'Marketing Video - Future of Ed', type: 'MP4', size: '128 MB', date: 'Oct 05, 2023' },
  ];

  // Mapping filter type to translation keys is tricky because state uses string values.
  // We'll keep state as English keys or simple codes, and display translated.
  const tabs = [
    { id: 'All', label: t('tabAll') },
    { id: 'Solution PPTs', label: t('tabSolutions') },
    { id: 'Case Studies', label: t('tabCases') },
    { id: 'Product Videos', label: t('tabVideos') }
  ];

  const filteredMaterials = materials.filter(item => {
    const matchesType = filterType === 'All' || 
                        (filterType === 'Solution PPTs' && item.type === 'PPTX') ||
                        (filterType === 'Case Studies' && item.type === 'PDF') || 
                        (filterType === 'Product Videos' && item.type === 'MP4');
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'PPTX': return { name: 'co_present', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' };
      case 'MP4': return { name: 'smart_display', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' };
      case 'PDF': return { name: 'picture_as_pdf', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' };
      case 'DOCX': return { name: 'article', color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20' };
      default: return { name: 'insert_drive_file', color: 'text-slate-600', bg: 'bg-slate-50' };
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display min-h-screen flex flex-col overflow-hidden pb-20">
      {/* Header */}
      <header className="bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
        <div className="flex items-center justify-between px-4 py-3">
          <button 
            onClick={() => navigate(-1)}
            className="text-slate-800 dark:text-white flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-2">{t('libraryTitle')}</h1>
          <button className="text-primary font-semibold text-base px-2 py-1 rounded hover:bg-primary/10 transition-colors">{t('select')}</button>
        </div>
        
        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className="relative flex items-center w-full h-11 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden group focus-within:ring-2 focus-within:ring-primary/50 transition-all">
            <div className="flex items-center justify-center pl-3 pr-2 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input 
              className="w-full bg-transparent border-none text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 text-base h-full py-0 pl-0 outline-none" 
              placeholder={t('searchLibrary')}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`flex h-8 shrink-0 items-center justify-center px-4 rounded-full text-sm font-medium shadow-sm transition-all active:scale-95 ${
                filterType === tab.id
                ? 'bg-primary text-white' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Quick Access / Favorites - Only show if not searching or if items match */}
        {!searchQuery && filterType === 'All' && (
          <div className="pt-4 pb-2">
            <div className="flex items-center justify-between px-4 mb-3">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">{t('quickAccess')}</h2>
                <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-[10px] font-bold px-1.5 py-0.5 rounded">{t('favorites')}</span>
              </div>
              <button className="text-xs text-primary font-medium hover:underline">{t('edit')}</button>
            </div>
            <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar pb-2">
              {materials.filter(m => m.isFavorite).map(item => {
                const icon = getIcon(item.type);
                return (
                  <div key={item.id} className="w-40 shrink-0 bg-surface-light dark:bg-surface-dark rounded-xl p-3 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col relative group">
                    <button className="absolute top-2 right-2 text-yellow-400 hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[20px] icon-filled">star</span>
                    </button>
                    <div className={`size-10 rounded-lg ${icon.bg} ${icon.color} flex items-center justify-center mb-2`}>
                      <span className="material-symbols-outlined text-2xl icon-filled">{icon.name}</span>
                    </div>
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-2 mb-3 h-8 leading-tight">{item.title}</h4>
                    <button className="w-full h-8 rounded-lg bg-[#07C160] hover:bg-[#06ad56] flex items-center justify-center text-white gap-1.5 text-xs font-bold transition-colors shadow-sm active:scale-95">
                      <span className="material-symbols-outlined text-[16px]">chat</span>
                      {t('wechat')}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* All Materials List */}
        <div className="px-4 mt-2 mb-2">
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            {searchQuery ? t('searchResults') : t('allMaterials')} ({filteredMaterials.length})
          </h2>
        </div>
        <div className="px-4 space-y-3 pb-6">
          {filteredMaterials.map(item => {
             const icon = getIcon(item.type);
             return (
              <div key={item.id} className="bg-surface-light dark:bg-surface-dark rounded-xl p-3 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col gap-3 relative group">
                 <button className={`absolute top-3 right-3 z-10 p-1 -mr-1 -mt-1 transition-colors hover:scale-110 ${item.isFavorite ? 'text-yellow-400' : 'text-slate-300 dark:text-slate-600 hover:text-yellow-400'}`}>
                    <span className={`material-symbols-outlined ${item.isFavorite ? 'icon-filled' : ''}`}>star</span>
                 </button>
                 <div className="flex items-start gap-3 pr-6">
                    <div className={`shrink-0 size-12 rounded-lg ${icon.bg} ${icon.color} flex items-center justify-center`}>
                      <span className="material-symbols-outlined text-3xl icon-filled">{icon.name}</span>
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <h3 className="text-slate-900 dark:text-white text-base font-semibold leading-tight truncate">{item.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">{item.type}</span>
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">{item.size} • {item.date}</p>
                      </div>
                    </div>
                 </div>
                 <div className="flex items-center gap-2 mt-1">
                    <button className="flex-1 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-[0.98]">{t('preview')}</button>
                    <button className="shrink-0 h-9 px-4 flex items-center justify-center gap-2 rounded-lg bg-[#07C160] hover:bg-[#06ad56] text-white transition-colors active:scale-[0.98] shadow-sm">
                      <span className="material-symbols-outlined text-[18px]">chat</span>
                      <span className="text-sm font-bold">{t('wechat')}</span>
                    </button>
                 </div>
              </div>
             );
          })}
          {filteredMaterials.length === 0 && (
            <div className="py-10 text-center text-slate-400">
              <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
              <p>{t('noMaterials')}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MaterialLibrary;