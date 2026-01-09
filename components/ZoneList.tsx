import React from 'react';
import { Zone } from '../types';

interface ZoneListProps {
  zones: Zone[];
  activeZoneId: number;
  onSelectZone: (id: number) => void;
  onAddZone: () => void;
}

const ZoneList: React.FC<ZoneListProps> = ({ zones, activeZoneId, onSelectZone, onAddZone }) => {
  return (
    <aside className="w-[300px] bg-white dark:bg-surface-dark border-r border-gray-200 dark:border-gray-700 flex flex-col z-20 hidden lg:flex">
      <div className="h-20 flex items-center justify-between px-6 shrink-0">
        <h3 className="font-bold text-slate-800 dark:text-white text-lg flex items-center gap-2 uppercase">
          <span className="material-symbols-outlined text-primary text-[28px]">domain</span>
          KHU VỰC
        </h3>
        <button 
          onClick={onAddZone}
          className="size-10 rounded-xl bg-white dark:bg-slate-700 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors flex items-center justify-center text-gray-500 hover:text-primary shadow-sm active:scale-95" 
          title="Thêm khu vực"
        >
          <span className="material-symbols-outlined text-[24px]">add</span>
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto thin-scrollbar p-6 pt-2 space-y-4">
        {zones.map((zone) => {
          const isActive = zone.id === activeZoneId;
          return (
            <div 
              key={zone.id}
              onClick={() => onSelectZone(zone.id)}
              className={`relative flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200 group border
                ${isActive 
                  ? 'bg-blue-50 dark:bg-primary/10 border-blue-100 dark:border-primary/20' 
                  : 'bg-transparent border-transparent hover:bg-gray-50 dark:hover:bg-slate-800'
                }`}
            >
              {/* Active Indicator Strip */}
              <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-colors ${isActive ? 'bg-primary' : 'bg-transparent'}`}></div>

              {/* Icon Container */}
              <div className={`size-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                isActive 
                ? 'bg-white dark:bg-surface-dark text-primary shadow-sm' 
                : 'bg-gray-100 dark:bg-slate-700 text-gray-500 group-hover:bg-white dark:group-hover:bg-slate-600'
              }`}>
                <span className="material-symbols-outlined text-[24px]">{zone.icon}</span>
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <p className={`text-[15px] font-bold truncate transition-colors ${
                  isActive 
                  ? 'text-primary' 
                  : 'text-slate-700 dark:text-gray-300'
                }`}>
                  {zone.name}
                </p>
                <p className={`text-[13px] truncate transition-colors ${
                  isActive 
                  ? 'text-primary/70 font-medium' 
                  : 'text-gray-400 group-hover:text-gray-500'
                }`}>
                  {zone.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default ZoneList;