import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ZoneList from './components/ZoneList';
import Cart from './components/Cart';
import Modal from './components/Modal';
import { TABLES, PRODUCTS, ZONES } from './constants';
import { TableStatus, Product, CartItem, Zone, Table } from './types';

function App() {
  const [zones, setZones] = useState<Zone[]>(ZONES);
  const [activeZoneId, setActiveZoneId] = useState(1);
  const [activeTableId, setActiveTableId] = useState<number>(1);
  
  // Initialize with some data for Table 1 (which is default active)
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { ...PRODUCTS[0], quantity: 1, note: "Ghi chú: Không hành tây" },
    { ...PRODUCTS[3], quantity: 2 },
    { ...PRODUCTS[5], quantity: 1 }
  ]);
  
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [showMobileCart, setShowMobileCart] = useState(false);

  // Logic to add a new zone
  const handleAddZone = () => {
    const newId = zones.length > 0 ? Math.max(...zones.map(z => z.id)) + 1 : 1;
    const newZone: Zone = {
      id: newId,
      name: `Khu vực mới ${newId}`,
      details: "0 bàn • 0 khách",
      icon: "add_location_alt"
    };
    setZones([...zones, newZone]);
    setActiveZoneId(newId);
  };

  // Select Table and Load Demo Data
  const handleSelectTable = (table: Table) => {
    setActiveTableId(table.id);
    
    // DEMO DATA LOGIC
    if (table.status === TableStatus.OCCUPIED) {
       // Randomize items for demo effect if we switch to an occupied table
       // In a real app, this would fetch the order from backend
       if (table.id === 1) {
          // Keep original demo data for Table 1
          setCartItems([
            { ...PRODUCTS[0], quantity: 1, note: "Ghi chú: Không hành tây" },
            { ...PRODUCTS[3], quantity: 2 },
            { ...PRODUCTS[5], quantity: 1 }
          ]);
       } else {
          setCartItems([
            { ...PRODUCTS[2], quantity: 1 },
            { ...PRODUCTS[4], quantity: 1, note: "Ít sốt" },
            { ...PRODUCTS[5], quantity: 2 }
          ]);
       }
    } else {
      // Empty table has no items
      setCartItems([]);
    }
  };

  // Logic to filter tables based on active zone
  const filteredTables = useMemo(() => {
    return TABLES.filter(table => table.zoneId === activeZoneId);
  }, [activeZoneId]);

  // Derived state for the active zone information
  const activeZone = zones.find(z => z.id === activeZoneId);
  const activeTable = TABLES.find(t => t.id === activeTableId);

  // Calculate stats for the current zone view
  const emptyCount = filteredTables.filter(t => t.status === TableStatus.EMPTY).length;
  const occupiedCount = filteredTables.filter(t => t.status === TableStatus.OCCUPIED).length;

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Show cart on mobile when adding item
    if (window.innerWidth < 1024) {
        setShowMobileCart(true);
    }
  };

  const handleUpdateQuantity = (itemId: number, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === itemId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      <Header />
      
      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar />
        <ZoneList 
          zones={zones}
          activeZoneId={activeZoneId} 
          onSelectZone={setActiveZoneId} 
          onAddZone={handleAddZone}
        />
        
        <main className="flex-1 bg-[#f1f5f9] dark:bg-background-dark overflow-y-auto thin-scrollbar p-4 md:p-6 flex flex-col gap-6">
          
          {/* Table Grid */}
          <div className="bg-white dark:bg-surface-dark rounded-3xl border border-gray-200 dark:border-gray-700 p-6 shadow-card shrink-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div>
                <h2 className="font-extrabold text-slate-800 dark:text-white flex items-center gap-3 text-2xl">
                  <span className="p-2 rounded-xl bg-primary/10 text-primary"><span className="material-symbols-outlined text-2xl">{activeZone?.icon || 'table_restaurant'}</span></span>
                  {activeZone?.name || 'Danh sách bàn'}
                </h2>
                <p className="text-sm text-gray-500 mt-1 ml-1">{activeZone?.details || 'Quản lý bàn'}</p>
              </div>
              <div className="flex gap-3">
                <span className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 rounded-lg text-sm font-bold border border-green-200 dark:border-green-800"><span className="size-2.5 rounded-full bg-green-500 shadow-sm"></span>Trống: {emptyCount}</span>
                <span className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 rounded-lg text-sm font-bold border border-orange-200 dark:border-orange-800"><span className="size-2.5 rounded-full bg-orange-500 shadow-sm"></span>Có khách: {occupiedCount}</span>
              </div>
            </div>

            {filteredTables.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                {filteredTables.map((table) => {
                  // Determine selection state based on State, not just Data Status
                  const isSelected = table.id === activeTableId;
                  const isOccupied = table.status === TableStatus.OCCUPIED;
                  const isEmpty = table.status === TableStatus.EMPTY;

                  let cardClass = "relative group rounded-2xl p-4 flex flex-col items-center gap-3 transition-all cursor-pointer ";
                  if (isSelected) cardClass += "bg-blue-50/50 dark:bg-primary/5 border-2 border-primary shadow-glow -translate-y-1";
                  else if (isOccupied) cardClass += "bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-orange-300 hover:-translate-y-1";
                  else cardClass += "bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-green-300 hover:-translate-y-1";

                  return (
                    <div 
                      key={table.id} 
                      className={cardClass}
                      onClick={() => handleSelectTable(table)}
                    >
                      <div className="w-full flex justify-between items-center">
                        <span className={`text-lg md:text-xl font-bold ${isSelected ? 'text-primary' : 'text-slate-700 dark:text-gray-200'}`}>{table.name}</span>
                        {isSelected && <span className="text-[10px] font-bold text-white bg-primary px-2.5 py-1 rounded-full uppercase tracking-wide">Đang chọn</span>}
                        {!isSelected && isOccupied && <span className="text-[10px] font-bold text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400 px-2.5 py-1 rounded-full uppercase tracking-wide">Có khách</span>}
                        {!isSelected && isEmpty && <span className="text-[10px] font-bold text-gray-500 bg-gray-100 dark:bg-slate-700 px-2.5 py-1 rounded-full uppercase tracking-wide">Trống</span>}
                      </div>
                      <div className="py-2 relative">
                        {isOccupied 
                          ? <span className="material-symbols-outlined text-[48px] md:text-[56px] text-orange-500 opacity-90">supervised_user_circle</span>
                          : <span className={`material-symbols-outlined text-[48px] md:text-[56px] ${isSelected ? 'text-primary drop-shadow-sm' : 'text-gray-300 group-hover:text-green-500 transition-colors'}`}>table_bar</span>
                        }
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setIsQrModalOpen(true); }}
                        className={`w-full py-2 md:py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all 
                          ${isSelected 
                            ? 'bg-white dark:bg-slate-800 border border-primary/20 text-primary hover:bg-primary hover:text-white shadow-sm' 
                            : 'bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-primary hover:border-primary/50'}`}
                      >
                        <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
                        <span className="hidden sm:inline">Xem/In QR</span>
                      </button>
                    </div>
                  );
                })}
                
                <button className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-800 hover:border-primary transition-all text-gray-400 hover:text-primary h-full min-h-[180px]">
                  <span className="material-symbols-outlined text-4xl">add_circle</span>
                  <span className="text-sm font-bold">Thêm bàn mới</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <span className="material-symbols-outlined text-[64px] mb-4 opacity-20">table_restaurant</span>
                <p className="text-lg font-medium">Khu vực này chưa có bàn nào</p>
                <button className="mt-4 px-6 py-2 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors">
                  Thêm bàn ngay
                </button>
              </div>
            )}
          </div>

          {/* Menu Grid */}
          <div className="flex-1 flex flex-col pb-24 md:pb-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-3">
                <span className="bg-primary w-2 h-8 rounded-full inline-block shadow-glow"></span>
                Thực đơn gọi món
              </h1>
              <div className="flex gap-2 w-full sm:w-auto overflow-x-auto no-scrollbar">
                <div className="flex bg-white dark:bg-surface-dark rounded-xl p-1 shadow-sm border border-gray-200 dark:border-gray-700 shrink-0">
                  <button className="px-4 py-1.5 rounded-lg bg-primary text-white text-sm font-bold shadow-sm whitespace-nowrap">Tất cả</button>
                  <button className="px-4 py-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors whitespace-nowrap">Đồ ăn</button>
                  <button className="px-4 py-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors whitespace-nowrap">Đồ uống</button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 pb-20">
              {PRODUCTS.map((product) => (
                <div key={product.id} onClick={() => handleAddToCart(product)} className="group bg-white dark:bg-surface-dark rounded-3xl overflow-hidden shadow-card hover:shadow-float border border-gray-200 dark:border-gray-700/50 flex flex-col cursor-pointer h-full transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url("${product.image}")` }}></div>
                    {product.isBestSeller && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide shadow-md z-10">Best Seller</div>
                    )}
                    {product.isVegetarian && (
                      <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-green-600 dark:text-green-400 shadow-sm z-10">Chay</div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                  </div>
                  <div className="p-4 md:p-5 flex flex-col flex-1 gap-2">
                    <div className="flex-1">
                      <h3 className="text-slate-800 dark:text-white text-base md:text-lg font-bold leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm line-clamp-2">{product.desc}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                      <span className="text-lg md:text-xl font-extrabold text-primary">{product.price.toLocaleString()}đ</span>
                      <button className="size-10 md:size-11 rounded-full bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-dark hover:scale-105 active:scale-95 transition-all flex items-center justify-center">
                        <span className="material-symbols-outlined text-[24px] md:text-[26px]">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Desktop Cart */}
        <div className="hidden lg:block h-full">
           <Cart 
              items={cartItems} 
              onUpdateQuantity={handleUpdateQuantity} 
              tableName={activeTable?.name || "Chưa chọn bàn"}
              zoneName={activeZone?.name || "---"}
            />
        </div>

        {/* Mobile Floating Action Button to view cart */}
        <div className="lg:hidden fixed bottom-6 right-6 z-40">
           <button 
             onClick={() => setShowMobileCart(true)}
             className="relative size-14 rounded-full bg-primary text-white shadow-xl shadow-primary/40 flex items-center justify-center animate-bounce"
           >
              <span className="material-symbols-outlined text-[28px]">shopping_cart</span>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold size-6 flex items-center justify-center rounded-full border-2 border-white">{cartItems.reduce((acc, i) => acc + i.quantity, 0)}</span>
           </button>
        </div>

        {/* Mobile Cart Drawer Overlay */}
        {showMobileCart && (
           <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
               <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileCart(false)}></div>
               <div className="w-[90%] sm:w-[420px] h-full bg-white relative animate-[fade-in_0.2s_ease-out]">
                  <Cart 
                    items={cartItems} 
                    onUpdateQuantity={handleUpdateQuantity} 
                    tableName={activeTable?.name || "Chưa chọn bàn"}
                    zoneName={activeZone?.name || "---"}
                  />
                  <button onClick={() => setShowMobileCart(false)} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full">
                    <span className="material-symbols-outlined">close</span>
                  </button>
               </div>
           </div>
        )}
      </div>

      <Modal isOpen={isQrModalOpen} onClose={() => setIsQrModalOpen(false)} title={`Mã QR - ${activeTable?.name || 'Bàn'}`}>
        <div className="bg-white p-4 rounded-2xl border-2 border-primary/20 shadow-inner mb-6 w-full flex justify-center">
          <img 
            alt="QR Code" 
            className="w-48 h-48 md:w-64 md:h-64 object-contain mix-blend-multiply dark:mix-blend-normal" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxrSZzr0J6I7bijJEMR0v7C06DNEruT7wy6RGgXUu-bLE_In1ydw4NOcCv21aElVLTuJpxNsY1UxsDEmfU2M4fy8wRSzzHLdm5hohkQ_43EzeUitr08i05pepsLtuIEpfJI3KVLlbf8IUYkklZj25MxnT6cXXQSP8MXTCSC7P6vPdJ71pv463S3qebABLDQg7mOfmlo7BJ7x5L4z-pGgwfvsS8wHwyAx_QMYtk_Zor6wPwJPDSs0jxlCJl8fNqhsbpTAt1jCOM9rc" 
          />
        </div>
        <p className="text-center text-gray-500 mb-6 text-sm">Quét mã để gọi món tại bàn</p>
        <div className="flex gap-3 w-full">
          <button className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">download</span> Tải xuống
          </button>
          <button className="flex-1 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">print</span> In mã QR
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;