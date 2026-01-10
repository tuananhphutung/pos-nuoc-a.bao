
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
  const [tables, setTables] = useState<Table[]>(TABLES);
  const [activeTableId, setActiveTableId] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Menu Filter State
  const [menuFilter, setMenuFilter] = useState<'all' | 'food' | 'drink'>('all');
  
  // Initialize with some data for Table 1
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { ...PRODUCTS[0], quantity: 1, note: "Ghi chú: Không hành tây" },
    { ...PRODUCTS[3], quantity: 2 },
    { ...PRODUCTS[5], quantity: 1 }
  ]);
  
  // Modals
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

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

  // Logic to add a new Table
  const handleAddTable = () => {
      const newId = tables.length > 0 ? Math.max(...tables.map(t => t.id)) + 1 : 1;
      const newTable: Table = {
          id: newId,
          name: `Bàn mới ${newId}`,
          status: TableStatus.EMPTY,
          zoneId: activeZoneId
      };
      setTables([...tables, newTable]);
      // Scroll to view logic would go here
  };

  const handleSelectTable = (table: Table) => {
    setActiveTableId(table.id);
    // DEMO: Reset or load cart based on table status
    if (table.status === TableStatus.OCCUPIED) {
       // Mock data switching
       if (table.id === 1) {
          setCartItems([
            { ...PRODUCTS[0], quantity: 1, note: "Ghi chú: Không hành tây" },
            { ...PRODUCTS[3], quantity: 2 },
            { ...PRODUCTS[5], quantity: 1 }
          ]);
       } else {
          setCartItems([
            { ...PRODUCTS[2], quantity: 1 },
            { ...PRODUCTS[4], quantity: 1, note: "Ít sốt" },
            { ...PRODUCTS[7], quantity: 2 }
          ]);
       }
    } else {
      setCartItems([]);
    }
  };

  // Filter Tables based on Zone AND Search Query
  const filteredTables = useMemo(() => {
    return tables.filter(table => {
        const matchesZone = table.zoneId === activeZoneId;
        const matchesSearch = table.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesZone && matchesSearch;
    });
  }, [activeZoneId, tables, searchQuery]);

  // Filter Products based on Category AND Search Query
  const filteredProducts = useMemo(() => {
      return PRODUCTS.filter(product => {
          const matchesCategory = menuFilter === 'all' || product.category === menuFilter;
          const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                product.desc.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesCategory && matchesSearch;
      });
  }, [menuFilter, searchQuery]);

  const activeZone = zones.find(z => z.id === activeZoneId);
  const activeTable = tables.find(t => t.id === activeTableId);

  // Stats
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
    // Auto Update Table Status to Occupied if it was empty (Visual feedback)
    if (activeTable && activeTable.status === TableStatus.EMPTY) {
        setTables(prev => prev.map(t => t.id === activeTableId ? {...t, status: TableStatus.OCCUPIED} : t));
    }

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

  // Cart Actions
  const handleClearCart = () => {
      if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ đơn hàng của bàn này?")) {
          setCartItems([]);
          // Reset table status to Empty if needed
          setTables(prev => prev.map(t => t.id === activeTableId ? {...t, status: TableStatus.EMPTY} : t));
      }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      <Header onSearch={setSearchQuery} searchValue={searchQuery} />
      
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

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                {filteredTables.map((table) => {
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
                
                <button 
                    onClick={handleAddTable}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white dark:hover:bg-slate-800 hover:border-primary transition-all text-gray-400 hover:text-primary h-full min-h-[180px] group"
                >
                  <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">add_circle</span>
                  <span className="text-sm font-bold">Thêm bàn mới</span>
                </button>
            </div>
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
                  <button 
                    onClick={() => setMenuFilter('all')}
                    className={`px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm whitespace-nowrap transition-colors ${menuFilter === 'all' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800'}`}
                  >
                    Tất cả
                  </button>
                  <button 
                    onClick={() => setMenuFilter('food')}
                    className={`px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm whitespace-nowrap transition-colors ${menuFilter === 'food' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800'}`}
                  >
                    Đồ ăn
                  </button>
                  <button 
                    onClick={() => setMenuFilter('drink')}
                    className={`px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm whitespace-nowrap transition-colors ${menuFilter === 'drink' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800'}`}
                  >
                    Đồ uống
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 pb-20">
              {filteredProducts.map((product) => (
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
              onClearCart={handleClearCart}
              onAddCustomer={() => setIsCustomerModalOpen(true)}
              onAddDiscount={() => setIsDiscountModalOpen(true)}
              onAddNote={() => setIsNoteModalOpen(true)}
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
                    onClearCart={handleClearCart}
                    onAddCustomer={() => setIsCustomerModalOpen(true)}
                    onAddDiscount={() => setIsDiscountModalOpen(true)}
                    onAddNote={() => setIsNoteModalOpen(true)}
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

      {/* MODALS */}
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

      <Modal isOpen={isNoteModalOpen} onClose={() => setIsNoteModalOpen(false)} title="Ghi chú đơn hàng">
        <textarea className="w-full h-32 p-4 border border-gray-300 rounded-xl mb-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="Ví dụ: Làm nhanh, ít cay..."></textarea>
        <button onClick={() => setIsNoteModalOpen(false)} className="w-full py-3 bg-primary text-white font-bold rounded-xl">Lưu ghi chú</button>
      </Modal>

      <Modal isOpen={isDiscountModalOpen} onClose={() => setIsDiscountModalOpen(false)} title="Mã giảm giá">
        <input type="text" className="w-full p-4 border border-gray-300 rounded-xl mb-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="Nhập mã giảm giá..." />
        <button onClick={() => setIsDiscountModalOpen(false)} className="w-full py-3 bg-primary text-white font-bold rounded-xl">Áp dụng</button>
      </Modal>

      <Modal isOpen={isCustomerModalOpen} onClose={() => setIsCustomerModalOpen(false)} title="Thông tin khách hàng">
        <div className="space-y-4 w-full">
            <input type="text" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="Số điện thoại khách..." />
            <input type="text" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="Tên khách hàng..." />
            <button onClick={() => setIsCustomerModalOpen(false)} className="w-full py-3 bg-primary text-white font-bold rounded-xl">Lưu thông tin</button>
        </div>
      </Modal>

    </div>
  );
}

export default App;
