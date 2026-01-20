import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ticket } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const ExpertSupport: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [description, setDescription] = useState('');

  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: '2901',
      title: t('ticket1Title'),
      description: t('ticket1Desc'),
      status: 'Processing',
      time: '2h ago',
      hasAudio: true
    },
    {
      id: '2894',
      title: t('ticket2Title'),
      description: t('ticket2Desc'),
      status: 'Pending',
      time: '5h ago'
    },
    {
      id: '2100',
      title: t('ticket3Title'),
      description: t('ticket3Desc'),
      status: 'Completed',
      time: 'Yesterday',
      hasPhotos: true
    },
    {
      id: '2088',
      title: t('ticket4Title'),
      description: t('ticket4Desc'),
      status: 'Completed',
      time: '2 days ago'
    }
  ]);

  const handleSubmitTicket = () => {
    if (!description.trim()) return;

    const newTicket: Ticket = {
      id: (Math.floor(Math.random() * 1000) + 3000).toString(),
      title: 'New Support Request',
      description: description,
      status: 'Pending',
      time: 'Just now',
    };

    setTickets([newTicket, ...tickets]);
    setDescription('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Processing': return 'bg-primary/10 text-primary dark:bg-blue-900/40 dark:text-blue-300';
      case 'Pending': return 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300';
      case 'Completed': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Processing': return { icon: 'confirmation_number', bg: 'bg-blue-50 dark:bg-blue-900/20 text-primary' };
      case 'Pending': return { icon: 'school', bg: 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400' };
      case 'Completed': return { icon: 'check_circle', bg: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' };
      default: return { icon: 'help', bg: 'bg-slate-100' };
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
        case 'Pending': return t('filterPending');
        case 'Processing': return t('filterProcessing');
        case 'Completed': return t('filterCompleted');
        default: return status;
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-50 h-full flex flex-col pb-20">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto w-full">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)} className="text-slate-800 dark:text-white p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">{t('expertSupportTitle')}</h2>
          </div>
          <div 
            onClick={() => navigate('/profile')}
            className="flex items-center justify-end cursor-pointer"
          >
            <div className="relative flex items-center justify-center rounded-full overflow-hidden size-10 bg-slate-200 dark:bg-slate-700">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGhY_49VmLlMZc4yR6RrpEdOOTvTA-YkeZI_j3xUBh-pggerRfvnBzggsdGGXZntCmPTNbdIzE3MapmJ1M_WvXUg3Ausjp2Reab2AuZGnZwsmkHfLjyrZWKxEy-4X1HyM9Ljeo91tl0RqXaD-Iv9RdLjF_l47xluTStOTyI-wpMOvOTk0Nc5N-wQvAfSt8o09i4FlC7gmf26Us_WN5FB6Wsx2L8VkHMBgb65sroAB6axMkNf8SgiJOWP0_JcBy3k0UPsenJrPMB6qF" alt="User" />
              <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900"></div>
            </div>
          </div>
        </div>
      </div>

      <main className="flex flex-col max-w-md mx-auto w-full p-4 gap-6 overflow-y-auto">
        {/* Chat with Expert Card */}
        <section>
          <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-slate-800 p-5 shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 size-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
            <div className="flex flex-col gap-3 relative z-10 flex-1">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-100 dark:bg-green-900/30 px-2 py-0.5 text-xs font-medium text-green-700 dark:text-green-400">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    {t('onlineNow')}
                  </span>
                </div>
                <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">{t('chatExpertTitle')}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{t('chatExpertDesc')}</p>
              </div>
              <button 
                onClick={() => navigate('/chat')}
                className="flex w-fit items-center justify-center gap-2 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-semibold h-10 px-5 shadow-md shadow-blue-500/20 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                {t('startChat')}
              </button>
            </div>
            {/* Avatar Stack Visual */}
            <div className="hidden sm:flex items-center justify-center pl-4">
              <div className="flex -space-x-3">
                <img className="inline-block size-10 rounded-full ring-2 ring-white dark:ring-slate-800 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApKbqCKr8dF-bpCZBqXxvVamBAF81tplJzZyrpU3UPxflH2Eu6BofHLKBamJMMQx1_vQB9MJRW4udSfln6U_jdBAlJ6DhOQxuB7K3VgSskOBcxRYqBD2768qf-1vQwbLygl-8kwZvqd8yi1RWuNtgu8IuzVRQ37YG_zcSUm4diG5ED5rJbuuyXS7YKtuSy5Yv80c76kZAkzLGCMk2djeHK1A_Oc81yxNZDhSzCVHsyvfPhGJ2ga-PNUJNNGY0-vOp5qST1traDC7GM" alt="Agent 1"/>
                <img className="inline-block size-10 rounded-full ring-2 ring-white dark:ring-slate-800 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh2piYaCluv2pnEfvD42TX08xDXTYoQkx-Wm062pMtgzfLQlm2VwegrqnOy7qxRgq5QYE2jio876J7goDEdVCP5uezS67Fj1QQ_YItKU0NUMHuo1lyMq8KLLd1CM0DNWHwiSffUY2Ye1uj1NzrXk0R_QO9rc-uFKlugtwv7cM6gTE2TzioX43IsiQh2avUK_Ra5mgomHo5zMI-9rrjasbruGGEhZLXULfxgMe4-Pzt685WE9CcNHz_y2n_8bsRlOzKj_MOshX5Ie-b" alt="Agent 2"/>
                <img className="inline-block size-10 rounded-full ring-2 ring-white dark:ring-slate-800 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5cJhn5hJ2uAyJsWJgqvq_-qouN9SNRhLh9Z8GGqNlA8GQOfVPwVY6ghcFoUs_2jzSWd4v6umpTOzhzcP8noc8S6tG__27TJ8UQfUXB8EAcGZHw2GEXPA4B8MCJHrASvC2IvOgg0BF5mUL4-Y3eeuSgEB7QhRJ0ypyB-ki1Sic_6nbH9FYYWoHyjGjJ-Qs4xFoX46O_Zr7WIEveIs7qn7jnt3EpPbH934ipY_ohhod9BZvlwfDRuPUAtlPAhpKJfncx-RgpnG_yT0q" alt="Agent 3"/>
              </div>
            </div>
          </div>
        </section>

        {/* Create New Ticket Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-slate-900 dark:text-white text-base font-bold">{t('newRequest')}</h3>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
            <label className="block mb-3">
              <span className="sr-only">Description</span>
              <textarea 
                className="form-textarea w-full rounded-lg bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-primary text-sm min-h-[100px] resize-none outline-none p-3" 
                placeholder={t('requestPlaceholder')}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </label>
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="p-2 rounded-lg text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors" title="Add Photo">
                  <span className="material-symbols-outlined">photo_camera</span>
                </button>
                <button className="p-2 rounded-lg text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors" title="Attach File">
                  <span className="material-symbols-outlined">image</span>
                </button>
                <button className="p-2 rounded-lg text-primary bg-primary/10 hover:bg-primary/20 transition-colors" title="Record Audio">
                  <span className="material-symbols-outlined">mic</span>
                </button>
              </div>
              <button 
                onClick={handleSubmitTicket}
                className="bg-slate-900 dark:bg-slate-700 text-white dark:text-slate-200 rounded-lg px-4 py-2 text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
              >
                {t('submitTicket')}
              </button>
            </div>
          </div>
        </section>

        {/* Ticket History Section */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <h3 className="text-slate-900 dark:text-white text-base font-bold">{t('ticketHistory')}</h3>
            {/* Search Bar */}
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input 
                className="block w-full p-2.5 pl-10 text-sm text-slate-900 border border-slate-200 rounded-lg bg-white dark:bg-slate-800 dark:border-slate-700 dark:placeholder-slate-400 dark:text-white focus:ring-primary focus:border-primary outline-none" 
                placeholder={t('searchTickets')}
                type="text"
              />
            </div>
            {/* Filter Chips */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              <button className="flex-shrink-0 px-4 py-1.5 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold shadow-sm">{t('filterAll')}</button>
              <button className="flex-shrink-0 px-4 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700">{t('filterPending')}</button>
              <button className="flex-shrink-0 px-4 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700">{t('filterProcessing')}</button>
              <button className="flex-shrink-0 px-4 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700">{t('filterCompleted')}</button>
            </div>
          </div>

          {/* Ticket List */}
          <div className="flex flex-col gap-3">
            {tickets.map((ticket) => {
               const statusStyle = getStatusColor(ticket.status);
               const statusIcon = getStatusIcon(ticket.status);
               return (
                <div key={ticket.id} className={`group flex flex-col gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 active:scale-[0.99] transition-transform duration-200 ${ticket.status === 'Completed' ? 'opacity-80 hover:opacity-100' : ''}`}>
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 size-10 rounded-lg flex items-center justify-center ${statusIcon.bg}`}>
                        <span className="material-symbols-outlined">{statusIcon.icon}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">#{ticket.id} • {ticket.time}</span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-1">{ticket.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{ticket.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-3 mt-1">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      {ticket.hasAudio && (
                        <>
                          <span className="material-symbols-outlined text-[16px]">mic</span>
                          <span>Voice Note (0:45)</span>
                        </>
                      )}
                      {ticket.hasPhotos && (
                        <>
                          <span className="material-symbols-outlined text-[16px]">image</span>
                          <span>2 Photos</span>
                        </>
                      )}
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle}`}>
                      {getStatusText(ticket.status)}
                    </span>
                  </div>
                </div>
               );
            })}
          </div>

          <div className="py-6 text-center">
            <p className="text-xs text-slate-400">Showing recent tickets. <button className="text-primary font-medium">{t('viewArchive')}</button></p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ExpertSupport;