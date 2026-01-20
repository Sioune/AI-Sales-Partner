import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';

const Analytics: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const chartData = [
    { page: 1, time: 12, label: '' },
    { page: 2, time: 24, label: '' },
    { page: 3, time: 8, label: '' },
    { page: 4, time: 130, active: true, label: '2m 10s' }, // High interest
    { page: 5, time: 45, label: '' },
    { page: 6, time: 10, label: '' },
    { page: 7, time: 30, label: '' },
    { page: 8, time: 25, label: '' },
    { page: 9, time: 15, label: '' },
    { page: 10, time: 40, label: '' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-slate-900 dark:text-white min-h-screen flex flex-col">
       {/* Header */}
       <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-20 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90">
         <div className="flex flex-col">
           <span className="text-xs font-medium text-primary uppercase tracking-wider mb-1">{t('salesAssistantTitle')}</span>
           <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight">{t('analyticsTitle')}</h2>
         </div>
         <div className="flex w-12 items-center justify-end">
           <button className="flex items-center justify-center rounded-lg h-10 w-10 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
             <span className="material-symbols-outlined">tune</span>
           </button>
         </div>
       </header>

       <div className="flex-1 overflow-y-auto pb-20">
         {/* Stats Section */}
         <section className="flex flex-col gap-4 p-4">
           <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
             {/* Total Shares */}
             <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 bg-white dark:bg-[#233648] shadow-sm border border-slate-100 dark:border-slate-700">
               <div className="flex justify-between items-start">
                 <span className="material-symbols-outlined text-primary text-2xl">share</span>
                 <span className="bg-green-500/10 text-green-600 dark:text-[#0bda5b] text-xs font-bold px-2 py-0.5 rounded-full">+5%</span>
               </div>
               <div>
                 <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">{t('totalShares')}</p>
                 <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight mt-1">142</p>
               </div>
             </div>
             {/* Total Opens */}
             <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 bg-white dark:bg-[#233648] shadow-sm border border-slate-100 dark:border-slate-700">
               <div className="flex justify-between items-start">
                 <span className="material-symbols-outlined text-primary text-2xl">visibility</span>
                 <span className="bg-green-500/10 text-green-600 dark:text-[#0bda5b] text-xs font-bold px-2 py-0.5 rounded-full">+12%</span>
               </div>
               <div>
                 <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">{t('totalOpens')}</p>
                 <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight mt-1">89</p>
               </div>
             </div>
             {/* Avg Time */}
             <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 bg-white dark:bg-[#233648] shadow-sm border border-slate-100 dark:border-slate-700">
               <div className="flex justify-between items-start">
                 <span className="material-symbols-outlined text-primary text-2xl">timer</span>
                 <span className="bg-orange-500/10 text-orange-600 dark:text-[#fa6238] text-xs font-bold px-2 py-0.5 rounded-full">-1%</span>
               </div>
               <div>
                 <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">{t('avgTime')}</p>
                 <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight mt-1">4m 12s</p>
               </div>
             </div>
           </div>
         </section>

         <div className="h-px bg-slate-200 dark:bg-slate-800 mx-4"></div>

         {/* Recent Shared Links */}
         <section className="flex flex-col">
            <div className="flex items-center justify-between px-4 pt-6 pb-2">
              <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">{t('recentLinks')}</h2>
              <button className="text-primary text-sm font-medium hover:underline">{t('viewAll')}</button>
            </div>

            {/* List Item 1 */}
            <div className="group relative overflow-hidden transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer">
              <div className="flex gap-4 px-4 py-4 justify-between items-start">
                 <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="relative flex-shrink-0">
                       <div className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-slate-100 dark:border-slate-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCqEsMM1IhpLQ3l4nF0e7JrfQFWEhp0qzQ4INK0nI352rdDKgypRx82UoDR46hwJjD9mo7rjDWxVJvVpCirFOcjLHN3xeGC_WFtU2XdE6ots9SIFReSlGAj-vz5utP6N5wt-W-yuK8OOqk_PvJbdPNLdj8AELa4ltkzU9voOoI8sJnehInWDtTIxJGKegSz8KsKQxQxssvjNvSxM5CT55b5bURfUlDQjMF4AtdXL9heK3Tsm-nMYgidmLEBqAYiZdae7fYBoJRNCaEm")' }}></div>
                       <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full border-2 border-white dark:border-background-dark p-0.5"><div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div></div>
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                       <p className="text-slate-900 dark:text-white text-base font-semibold leading-snug truncate">Principal Skinner</p>
                       <p className="text-slate-500 dark:text-[#92adc9] text-xs font-normal leading-normal truncate">Springfield Elementary • Active 10m ago</p>
                       <div className="flex items-center gap-1.5 mt-1">
                          <span className="material-symbols-outlined text-slate-400 text-[14px]">description</span>
                          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium leading-normal truncate">K12 AI Curriculum Proposal.pdf</p>
                       </div>
                    </div>
                 </div>
                 <div className="shrink-0 flex flex-col items-end gap-1 pl-2">
                    <span className="text-xs font-bold text-primary">60%</span>
                    <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-[#324d67] overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: '60%' }}></div></div>
                    <p className="text-slate-400 text-[10px] font-medium">12/20 pgs</p>
                 </div>
              </div>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-800/50 mx-4"></div>

            {/* List Item 2 */}
            <div className="group relative overflow-hidden transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer">
              <div className="flex gap-4 px-4 py-4 justify-between items-start">
                 <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="relative flex-shrink-0">
                       <div className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-slate-100 dark:border-slate-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA30ekb-1runVvXTYJqhmf48SnzI4s_FvCT4onlByfLcnxzsl0A0Ws4qV08_5Wx9nMSlJiNhRF6v8Mt5JT3lnZV5q7UzSDVdQlWH1Nx-znAOCs8B3tRZTlpWjlPj65LbmzUQwRMB8LvpL71iYj2vlxhBNf_HC4sf26BqiGWdkW9UY9M979CqgqU10Ca0harwljpSysMbL7d1Qiq7cX9mj448sEqWHGIZMgDS9qQzQePvjeCJ204JrWcD7jcHwS5W5C2qiC2qdwM2PFs")' }}></div>
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                       <p className="text-slate-900 dark:text-white text-base font-semibold leading-snug truncate">Supt. Chalmers</p>
                       <p className="text-slate-500 dark:text-[#92adc9] text-xs font-normal leading-normal truncate">District 4 • Active 2h ago</p>
                       <div className="flex items-center gap-1.5 mt-1">
                          <span className="material-symbols-outlined text-slate-400 text-[14px]">description</span>
                          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium leading-normal truncate">Budget Implementation Guide.pdf</p>
                       </div>
                    </div>
                 </div>
                 <div className="shrink-0 flex flex-col items-end gap-1 pl-2">
                    <span className="text-xs font-bold text-primary">70%</span>
                    <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-[#324d67] overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: '70%' }}></div></div>
                    <p className="text-slate-400 text-[10px] font-medium">5/8 pgs</p>
                 </div>
              </div>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-800/50 mx-4"></div>

            {/* List Item 3 (Active) */}
            <div className="relative bg-slate-50 dark:bg-[#1c2a38] border-y border-slate-200 dark:border-slate-700/50 my-2">
               <div className="flex gap-4 px-4 py-4 justify-between items-start">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                     <div className="relative flex-shrink-0">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-slate-100 dark:border-slate-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCtS9UDA84T70A_N9H1TOjsVKmeZ4hZ0eLeSzI89hyXsZAQL4ciRVeAFCKYvtVJ4miIfLSlMdxcsBuZvhH66C2zrJvLNz11I6jOJhqM2lhp0tMV4U3w241oFb8eaOIegeMXXIvDZHxlZVut5iZpWNlhTJ8dHJwPvzjQNeHuDR7QMrHuS_1DXUT0fPKH0uathMI-Wv-iIsyQ3pLpcD1g2k-IriqivV3dXZwe7cz9fHbPtTTvTPNP0_XqZyZFEWjoptflZFHOG4bYYJB0")' }}></div>
                        <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full border-2 border-white dark:border-[#1c2a38] p-0.5"><div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div></div>
                     </div>
                     <div className="flex flex-col justify-center min-w-0">
                        <p className="text-slate-900 dark:text-white text-base font-semibold leading-snug truncate">Ms. Krabappel</p>
                        <p className="text-slate-500 dark:text-[#92adc9] text-xs font-normal leading-normal truncate">Grade 4 Lead • {t('activeNow')}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                           <span className="material-symbols-outlined text-slate-400 text-[14px]">description</span>
                           <p className="text-slate-600 dark:text-slate-300 text-xs font-medium leading-normal truncate">Classroom AI Tools.pdf</p>
                        </div>
                     </div>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-1 pl-2">
                     <span className="text-xs font-bold text-primary">100%</span>
                     <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-[#324d67] overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: '100%' }}></div></div>
                     <p className="text-slate-400 text-[10px] font-medium">10/10 pgs</p>
                  </div>
               </div>
               
               {/* Chart Container */}
               <div className="px-4 pb-4 pt-0">
                 <div className="bg-white dark:bg-[#111a22] rounded-lg p-4 border border-slate-200 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-4">
                       <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t('timeSpent')}</h4>
                       <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded font-bold">{t('highInterest')}: Page 4</span>
                    </div>
                    <div className="h-32 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 15, right: 0, left: 0, bottom: 0 }}>
                           <Bar dataKey="time" radius={[2, 2, 0, 0]}>
                              {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.active ? '#137fec' : '#334155'} />
                              ))}
                              <LabelList 
                                dataKey="label" 
                                position="top" 
                                style={{ fill: '#137fec', fontSize: '10px', fontWeight: 'bold' }} 
                              />
                           </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    {/* X Axis Labels Custom */}
                    <div className="flex justify-between px-2 mt-1">
                       {chartData.map((d) => (
                          <span key={d.page} className={`text-[9px] w-full text-center ${d.active ? 'text-primary font-bold' : 'text-slate-400'}`}>{d.page}</span>
                       ))}
                    </div>
                 </div>
               </div>
            </div>

            {/* List Item 4 */}
            <div className="group relative overflow-hidden transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer">
              <div className="flex gap-4 px-4 py-4 justify-between items-start">
                 <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="relative flex-shrink-0">
                       <div className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-slate-100 dark:border-slate-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBu6OHH4wUvtlwS_qbkPMSFPVXcW3j4beBypVt1fs8rPczJpLzV4zT71O1kAXzC7nSt7naqZ3KerqwjS8Jaw6eH7lDugH-vr2VUvyZT3HZ7YRGwDlUoAhl6mtVmD7F9dbrGWShcjeH6JhzcAY4A9wnd0IjAIUIiZ0rsu0CjyHJaMJ7cnbtzgwlO0yerHmtJvOT0lV0gqw9IwIpY5_PTDWWHtxkF6D6p3tPjXYi4M7DiznNYtwYqfkbUnIDngHsCqIZU06rnb_PFws9x")' }}></div>
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                       <p className="text-slate-900 dark:text-white text-base font-semibold leading-snug truncate">Principal Wiggum</p>
                       <p className="text-slate-500 dark:text-[#92adc9] text-xs font-normal leading-normal truncate">Springfield High • Active 5h ago</p>
                       <div className="flex items-center gap-1.5 mt-1">
                          <span className="material-symbols-outlined text-slate-400 text-[14px]">description</span>
                          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium leading-normal truncate">Security Systems Overview.pdf</p>
                       </div>
                    </div>
                 </div>
                 <div className="shrink-0 flex flex-col items-end gap-1 pl-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">10%</span>
                    <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-[#324d67] overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: '10%' }}></div></div>
                    <p className="text-slate-400 text-[10px] font-medium">1/10 pgs</p>
                 </div>
              </div>
            </div>
         </section>
       </div>
       
       {/* Floating Action Button */}
       <div className="absolute bottom-6 right-6">
         <button className="bg-primary hover:bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
           <span className="material-symbols-outlined text-2xl">add_link</span>
         </button>
       </div>
    </div>
  );
};

export default Analytics;