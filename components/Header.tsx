import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 shrink-0 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 lg:px-6 z-30 shadow-sm relative">
      <div className="flex items-center gap-4 w-auto lg:w-72">
        <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-lg shadow-primary/30 shrink-0">
          <span className="material-symbols-outlined text-[24px]">point_of_sale</span>
        </div>
        <div className="flex flex-col hidden sm:flex">
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hệ thống POS</span>
          <button className="flex items-center gap-1 text-slate-800 dark:text-white text-sm font-bold leading-tight group hover:text-primary transition-colors">
            CN Quận 1 - Center
            <span className="material-symbols-outlined text-[18px] transition-transform group-hover:rotate-180">keyboard_arrow_down</span>
          </button>
        </div>
      </div>
      
      <div className="flex-1 max-w-2xl mx-4 hidden md:block">
        <div className="relative w-full group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
          <input 
            className="w-full h-11 pl-10 pr-12 bg-gray-100 dark:bg-slate-800/50 border-none focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-primary/50 rounded-xl text-sm transition-all outline-none placeholder:text-gray-400" 
            placeholder="Tìm kiếm bàn, khu vực, món ăn (F3)..." 
            type="text"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="hidden xl:inline-flex items-center h-6 px-2 text-[11px] font-bold text-gray-500 bg-white dark:bg-slate-700 rounded-md border border-gray-200 dark:border-gray-600 shadow-sm">Ctrl + K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 justify-end w-auto lg:w-72">
        <div className="text-right hidden xl:block">
          <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400">Thu ngân</p>
          <p className="text-sm font-bold text-slate-800 dark:text-white truncate max-w-[120px]">Trần Minh Tâm</p>
        </div>
        <button className="size-10 rounded-full bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center justify-center transition-colors relative border border-gray-200 dark:border-gray-700">
          <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">notifications</span>
          <span className="absolute top-2 right-2 size-2.5 bg-red-500 rounded-full border-2 border-white dark:border-surface-dark"></span>
        </button>
        <button className="size-10 rounded-full overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm">
          <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnXXrxiWlYGonnNLlis1inlP0RMNb-TxZJnMy8dp10PbGER0tw1lp9G2tGjFeULTsf2-39IEQe4yIXP5-8OUDrX9FhNBQhtycVvM_IgdsZdWXoenVVdTFRkfrdlr09I3wD8G3ptygGBe_DpYIyBOe__Cg3eu52L67VjgwgDNdesXTdKMFzCSy11PLoRBHJOUtukNsvhPmH8oM_LAwUO4cbWqhrefG7m-339mJqgwfPHK-575xKBuNnbDkQ93PLlp_1mMykm48lumY" />
        </button>
      </div>
    </header>
  );
};

export default Header;