
import React, { useState, useRef, useEffect } from 'react';

interface HeaderProps {
  onSearch: (query: string) => void;
  searchValue: string;
}

const Header: React.FC<HeaderProps> = ({ onSearch, searchValue }) => {
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const branchRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const branches = [
    { id: 1, name: 'CN Quận 1 - Center', active: true },
    { id: 2, name: 'CN Quận 3 - Võ Văn Tần', active: false },
    { id: 3, name: 'CN Thủ Đức - Gigamall', active: false },
    { id: 4, name: 'CN Tân Bình - Cộng Hòa', active: false },
  ];

  const userMenu = [
    { icon: 'person', label: 'Thông tin tài khoản' },
    { icon: 'calendar_month', label: 'Ca làm việc' },
    { icon: 'receipt_long', label: 'Lịch sử đơn hàng' },
    { icon: 'logout', label: 'Đăng xuất', color: 'text-red-500' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (branchRef.current && !branchRef.current.contains(event.target as Node)) {
        setIsBranchOpen(false);
      }
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setIsUserOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 shrink-0 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 lg:px-6 z-30 shadow-sm relative">
      <div className="flex items-center gap-4 w-auto lg:w-72">
        <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-lg shadow-primary/30 shrink-0">
          <span className="material-symbols-outlined text-[24px]">point_of_sale</span>
        </div>
        
        {/* Branch Selector Dropdown */}
        <div className="flex flex-col hidden sm:flex relative" ref={branchRef}>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5 select-none">Hệ thống POS</span>
          <button 
            onClick={() => setIsBranchOpen(!isBranchOpen)}
            className={`flex items-center gap-1 text-sm font-bold leading-none group transition-all px-2 py-1.5 rounded-lg border 
              ${isBranchOpen 
                ? 'bg-blue-100 text-primary border-blue-200' 
                : 'text-slate-800 dark:text-white bg-blue-50 dark:bg-slate-700 border-blue-100 dark:border-slate-600 hover:text-primary'
              }`}
          >
            CN Quận 1 - Center
            <span className={`material-symbols-outlined text-[18px] transition-transform duration-200 ${isBranchOpen ? 'rotate-180' : ''}`}>keyboard_arrow_down</span>
          </button>

          {/* Branch Dropdown Menu */}
          {isBranchOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-surface-dark rounded-xl shadow-xl border border-gray-200 dark:border-gray-600 py-1.5 z-50 animate-[fade-in_0.1s_ease-out]">
              <div className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Chọn chi nhánh</div>
              {branches.map((branch) => (
                <button 
                  key={branch.id}
                  className="w-full text-left px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                  onClick={() => setIsBranchOpen(false)}
                >
                  <span className={`text-sm font-semibold ${branch.active ? 'text-primary' : 'text-slate-700 dark:text-gray-200'}`}>
                    {branch.name}
                  </span>
                  {branch.active && <span className="material-symbols-outlined text-primary text-[18px]">check</span>}
                </button>
              ))}
              <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
                 <button className="w-full text-left px-4 py-2.5 flex items-center gap-2 text-sm font-bold text-primary hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">add</span>
                    Thêm chi nhánh mới
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="flex-1 max-w-2xl mx-4 hidden md:block">
        <div className="relative w-full group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
          <input 
            className="w-full h-11 pl-10 pr-12 bg-gray-100 dark:bg-slate-800/50 border-none focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-primary/50 rounded-xl text-sm transition-all outline-none placeholder:text-gray-400 font-medium" 
            placeholder="Tìm kiếm bàn, khu vực, món ăn (F3)..." 
            type="text"
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="hidden xl:inline-flex items-center h-6 px-2 text-[11px] font-bold text-gray-500 bg-white dark:bg-slate-700 rounded-md border border-gray-200 dark:border-gray-600 shadow-sm">Ctrl + K</kbd>
          </div>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="flex items-center gap-4 justify-end w-auto lg:w-72" ref={userRef}>
        <div className="text-right hidden xl:block leading-tight cursor-pointer" onClick={() => setIsUserOpen(!isUserOpen)}>
          <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-0.5">Thu ngân</p>
          <p className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[120px]">Trần Minh Tâm</p>
        </div>
        <div className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-gray-700 relative">
            <button className="size-10 rounded-full bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center justify-center transition-colors relative border border-gray-200 dark:border-gray-700">
              <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">notifications</span>
              <span className="absolute top-2 right-2 size-2.5 bg-red-500 rounded-full border-2 border-white dark:border-surface-dark"></span>
            </button>
            <button 
              onClick={() => setIsUserOpen(!isUserOpen)}
              className={`size-10 rounded-full overflow-hidden border-2 shadow-sm ring-1 ring-gray-100 dark:ring-gray-700 transition-all
                ${isUserOpen ? 'border-primary ring-primary/30' : 'border-white dark:border-slate-700'}`}
            >
              <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnXXrxiWlYGonnNLlis1inlP0RMNb-TxZJnMy8dp10PbGER0tw1lp9G2tGjFeULTsf2-39IEQe4yIXP5-8OUDrX9FhNBQhtycVvM_IgdsZdWXoenVVdTFRkfrdlr09I3wD8G3ptygGBe_DpYIyBOe__Cg3eu52L67VjgwgDNdesXTdKMFzCSy11PLoRBHJOUtukNsvhPmH8oM_LAwUO4cbWqhrefG7m-339mJqgwfPHK-575xKBuNnbDkQ93PLlp_1mMykm48lumY" />
            </button>

            {/* User Dropdown Menu */}
            {isUserOpen && (
              <div className="absolute top-full right-0 mt-3 w-60 bg-white dark:bg-surface-dark rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 py-2 z-50 animate-[fade-in_0.1s_ease-out]">
                 <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 mb-1 flex items-center gap-3">
                    <div className="size-10 rounded-full bg-blue-50 text-primary flex items-center justify-center font-bold text-lg">T</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-white">Trần Minh Tâm</p>
                      <p className="text-xs text-gray-500">Mã NV: POS-089</p>
                    </div>
                 </div>
                 {userMenu.map((item, idx) => (
                    <button 
                      key={idx}
                      className={`w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors ${item.color || 'text-slate-700 dark:text-gray-200'}`}
                      onClick={() => setIsUserOpen(false)}
                    >
                      <span className={`material-symbols-outlined text-[20px] ${item.color ? '' : 'text-gray-400'}`}>{item.icon}</span>
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                 ))}
              </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;
