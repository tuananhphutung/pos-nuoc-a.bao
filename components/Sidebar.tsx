import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <nav className="w-[80px] hidden sm:flex flex-col bg-white dark:bg-surface-dark border-r border-gray-200 dark:border-gray-700 shrink-0 z-20">
      <div className="flex-1 overflow-y-auto thin-scrollbar py-4 flex flex-col items-center gap-2">
        <button className="w-[64px] h-[64px] flex flex-col items-center justify-center gap-1 rounded-xl bg-primary/10 text-primary relative group transition-all">
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-primary rounded-r-full"></span>
          <span className="material-symbols-outlined text-[28px]">table_restaurant</span>
          <span className="text-[10px] font-bold">Bàn & Khu</span>
        </button>
        <button className="w-[64px] h-[64px] flex flex-col items-center justify-center gap-1 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all group">
          <span className="material-symbols-outlined text-[28px] group-hover:scale-110 transition-transform">receipt_long</span>
          <span className="text-[10px] font-medium">Đơn hàng</span>
        </button>
        <button className="w-[64px] h-[64px] flex flex-col items-center justify-center gap-1 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all group">
          <span className="material-symbols-outlined text-[28px] group-hover:scale-110 transition-transform">inventory_2</span>
          <span className="text-[10px] font-medium">Kho hàng</span>
        </button>
        <div className="h-px w-10 bg-gray-200 dark:bg-gray-700 my-2"></div>
        <button className="w-[64px] h-[64px] flex flex-col items-center justify-center gap-1 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all group" title="Cài đặt">
          <span className="material-symbols-outlined text-[28px] group-hover:rotate-90 transition-transform duration-500">settings</span>
          <span className="text-[10px] font-medium">Hệ thống</span>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;