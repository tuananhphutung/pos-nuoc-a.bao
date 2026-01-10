
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: number, delta: number) => void;
  onClearCart: () => void;
  onAddCustomer: () => void;
  onAddDiscount: () => void;
  onAddNote: () => void;
  tableName: string;
  zoneName: string;
}

const Cart: React.FC<CartProps> = ({ 
    items, 
    onUpdateQuantity, 
    onClearCart,
    onAddCustomer,
    onAddDiscount,
    onAddNote,
    tableName, 
    zoneName 
}) => {
  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const subtotal = calculateTotal();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <aside className="w-full md:w-[420px] bg-white dark:bg-surface-dark border-l border-gray-200 dark:border-gray-700 flex flex-col shrink-0 z-30 shadow-2xl relative h-full">
      <div className="h-16 px-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between shrink-0 bg-gray-50/50 dark:bg-surface-dark">
        <div className="flex items-center gap-3">
          <h2 className="font-extrabold text-xl text-slate-800 dark:text-white">{tableName}</h2>
          <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-md whitespace-nowrap">{zoneName}</span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={onClearCart}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" 
            title="Xóa toàn bộ"
          >
            <span className="material-symbols-outlined text-[22px]">delete_sweep</span>
          </button>
          <button 
            onClick={onAddCustomer}
            className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" 
            title="Thêm khách hàng"
          >
            <span className="material-symbols-outlined text-[22px]">person_add</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto thin-scrollbar p-6 space-y-5">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <span className="material-symbols-outlined text-[48px] mb-2">shopping_cart_off</span>
            <p>Chưa có món nào được chọn</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-4 group hover:bg-gray-50 dark:hover:bg-slate-800/50 p-3 -mx-3 rounded-2xl transition-colors cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-slate-700">
              <div 
                className="size-20 rounded-xl bg-gray-100 dark:bg-slate-700 bg-cover bg-center shrink-0 border border-gray-200 dark:border-gray-600 shadow-sm"
                style={{ backgroundImage: `url("${item.image}")` }}
              ></div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-bold text-base text-slate-800 dark:text-white line-clamp-2">{item.name}</h4>
                  <span className="font-bold text-base text-slate-900 dark:text-white">{item.price.toLocaleString()}đ</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex-1">
                     {item.note && (
                        <p className="text-xs text-orange-500 font-bold bg-orange-50 w-fit px-2 py-0.5 rounded border border-orange-100">
                          {item.note}
                        </p>
                     )}
                  </div>
                  <div className="flex items-center bg-white dark:bg-slate-700 border border-gray-200 dark:border-gray-600 rounded-lg p-0.5 shadow-sm">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onUpdateQuantity(item.id, -1); }}
                      className="size-7 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-all"
                    >
                      <span className="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-800 dark:text-white select-none">{item.quantity}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onUpdateQuantity(item.id, 1); }}
                      className="size-7 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-all"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-6 bg-gray-50 dark:bg-surface-dark/50 border-t border-gray-200 dark:border-gray-700 shrink-0 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button 
            onClick={onAddDiscount}
            className="flex items-center justify-center gap-2 py-3 px-3 bg-white dark:bg-surface-dark border border-gray-300 dark:border-gray-600 rounded-xl text-sm font-semibold hover:border-primary hover:text-primary transition-all shadow-sm group"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">percent</span>
            Mã giảm giá
          </button>
          <button 
            onClick={onAddNote}
            className="flex items-center justify-center gap-2 py-3 px-3 bg-white dark:bg-surface-dark border border-gray-300 dark:border-gray-600 rounded-xl text-sm font-semibold hover:border-primary hover:text-primary transition-all shadow-sm group"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">edit_note</span>
            Ghi chú
          </button>
        </div>
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>Tạm tính ({items.reduce((acc, i) => acc + i.quantity, 0)} món)</span>
            <span className="font-medium">{subtotal.toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>Thuế VAT (8%)</span>
            <span className="font-medium">{tax.toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between text-2xl font-extrabold text-slate-800 dark:text-white pt-4 border-t border-gray-200 dark:border-gray-700">
            <span>Tổng cộng</span>
            <span className="text-primary">{total.toLocaleString()}đ</span>
          </div>
        </div>
        <button className="w-full bg-success hover:bg-emerald-600 text-white font-bold text-lg h-16 rounded-2xl shadow-xl shadow-success/20 flex items-center justify-between px-6 transition-all active:scale-[0.98] group">
          <span className="flex flex-col items-start leading-none">
            <span className="text-xs font-medium opacity-80 uppercase tracking-wide mb-1">Thanh toán & In</span>
            <span>Xác nhận</span>
          </span>
          <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1.5 border border-white/20">
            <span className="text-sm font-bold">F4</span>
            <span className="material-symbols-outlined text-[22px] group-hover:translate-x-1 transition-transform">print</span>
          </div>
        </button>
      </div>
    </aside>
  );
};

export default Cart;
