import React, { useState, useEffect } from 'react';
import {
  Calculator,
  Tag,
  Target,
  Scale,
  Percent,
  ClipboardCheck,
  Plus,
  Trash2,
  Printer,
  LogOut,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Wallet,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ShoppingBag,
  Layers,
  PieChart,
  LayoutGrid,
} from 'lucide-react';
import AuthScreen from './components/AuthScreen';
import { NewBusinessModal, PrintReport, formatRp } from './components/DashboardTabs';
import { INITIAL_PRODUCTS } from './data/presets';

function roundTo500(val) {
  const clean = Math.max(500, Number(val) || 500);
  return Math.ceil(clean / 500) * 500;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [activeId, setActiveId] = useState(INITIAL_PRODUCTS[0].id);

  // 'home' = Halaman Utama Pilihan Fitur | 'hpp' | 'pricing' | 'target' | 'bep' | 'promo' | 'tracker'
  const [activeView, setActiveView] = useState('home');
  const [animDir, setAnimDir] = useState('right');

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  useEffect(() => {
    const savedSession = localStorage.getItem('cuanpro_2027_session');
    if (savedSession) {
      try {
        setUser(JSON.parse(savedSession));
      } catch {
        localStorage.removeItem('cuanpro_2027_session');
      }
    }
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    const key = `cuanpro_2027_data_${user.email}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const normalized = parsed.map((p) => ({
            equipmentCost: 500000,
            monthlyRent: 300000,
            promoType: 'discount_pct',
            promoValue: 15,
            todaySoldUnits: 0,
            ...p,
          }));
          setProducts(normalized);
          setActiveId(normalized[0].id);
          return;
        }
      } catch {
        // fallback ke initial
      }
    }
    setProducts(INITIAL_PRODUCTS);
    setActiveId(INITIAL_PRODUCTS[0].id);
  }, [user]);

  useEffect(() => {
    if (!user?.email) return;
    const key = `cuanpro_2027_data_${user.email}`;
    localStorage.setItem(key, JSON.stringify(products));
  }, [products, user]);

  const handleLogout = () => {
    localStorage.removeItem('cuanpro_2027_session');
    setUser(null);
  };

  if (!user) {
    return <AuthScreen onLoginSuccess={(u) => setUser(u)} />;
  }

  const activeProduct = products.find((p) => p.id === activeId) || products[0];

  const updateProduct = (field, value) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === activeProduct.id ? { ...p, [field]: value } : p))
    );
  };

  const handleItemChange = (itemId, field, value) => {
    const updatedItems = activeProduct.items.map((it) =>
      it.id === itemId ? { ...it, [field]: value } : it
    );
    updateProduct('items', updatedItems);
  };

  const handleAddItem = () => {
    const newItem = {
      id: 'it-' + Date.now(),
      name: 'Komponen Modal Tambahan',
      cost: 10000,
    };
    updateProduct('items', [...activeProduct.items, newItem]);
  };

  const handleRemoveItem = (itemId) => {
    if (activeProduct.items.length <= 1) return;
    updateProduct(
      'items',
      activeProduct.items.filter((it) => it.id !== itemId)
    );
  };

  const handleAddProduct = (newProd) => {
    setProducts((prev) => [...prev, newProd]);
    setActiveId(newProd.id);
    openFeature('hpp');
  };

  const handleDeleteProduct = () => {
    if (products.length <= 1) return;
    const filtered = products.filter((p) => p.id !== activeProduct.id);
    setProducts(filtered);
    setActiveId(filtered[0].id);
  };

  // ==========================================================================
  // PERHITUNGAN REAL-TIME TERPUSAT
  // ==========================================================================
  const totalModal = activeProduct.items.reduce(
    (sum, it) => sum + Math.max(0, Number(it.cost) || 0),
    0
  );
  const batchYield = Math.max(1, Number(activeProduct.batchYield) || 1);
  const hppPerUnit = totalModal / batchYield;

  const priceHemat = roundTo500(hppPerUnit * 1.3);
  const priceIdeal = roundTo500(hppPerUnit * 1.5);
  const pricePremium = roundTo500(hppPerUnit * 1.8);
  const priceCustom = Math.max(500, Number(activeProduct.customPrice) || priceIdeal);

  let activeSellingPrice = priceIdeal;
  if (activeProduct.priceTier === 'hemat') activeSellingPrice = priceHemat;
  else if (activeProduct.priceTier === 'premium') activeSellingPrice = pricePremium;
  else if (activeProduct.priceTier === 'custom') activeSellingPrice = priceCustom;

  const netProfitPerUnit = activeSellingPrice - hppPerUnit;
  const profitMarginPct =
    activeSellingPrice > 0 ? (netProfitPerUnit / activeSellingPrice) * 100 : 0;

  // Harga Ojol / Marketplace (Admin 20% + Rp 1.500)
  const ojolPrice = roundTo500((activeSellingPrice + 1500) / 0.8);

  // Paket Bundling Isi 5 (Diskon 8%)
  const bundling5Price = roundTo500(activeSellingPrice * 5 * 0.92);
  const bundling5Profit = bundling5Price - hppPerUnit * 5;

  // Target Laba & Bagi Hasil 4 Amplop
  const targetNetProfit = Math.max(0, Number(activeProduct.targetNetProfit) || 0);
  const sellingDays = Math.max(1, Number(activeProduct.sellingDays) || 1);
  const dailyProfitTarget = targetNetProfit / sellingDays;
  const dailyUnitsNeeded =
    netProfitPerUnit > 0 ? Math.ceil(dailyProfitTarget / netProfitPerUnit) : 0;
  const dailyRevenue = dailyUnitsNeeded * activeSellingPrice;
  const totalRevenue = dailyRevenue * sellingDays;

  const dailyActualNetProfit = Math.max(0, dailyUnitsNeeded * netProfitPerUnit);
  const envStock40 = dailyActualNetProfit * 0.4;
  const envSaving35 = dailyActualNetProfit * 0.35;
  const envZakat10 = dailyActualNetProfit * 0.1;
  const envPersonal15 = dailyActualNetProfit * 0.15;

  // Cek Balik Modal (BEP) & Sewa
  const equipmentCost = Math.max(0, Number(activeProduct.equipmentCost) || 0);
  const monthlyRent = Math.max(0, Number(activeProduct.monthlyRent) || 0);
  const dailyRentUnits =
    netProfitPerUnit > 0 ? Math.ceil(monthlyRent / 30 / netProfitPerUnit) : 0;
  const bepTotalUnits =
    netProfitPerUnit > 0 ? Math.ceil((equipmentCost + monthlyRent) / netProfitPerUnit) : 0;
  const bepDays = dailyUnitsNeeded > 0 ? Math.ceil(bepTotalUnits / dailyUnitsNeeded) : 0;

  // Uji Promo Anti-Boncos
  const promoType = activeProduct.promoType || 'discount_pct';
  const promoValue = Math.max(1, Number(activeProduct.promoValue) || 1);
  let effectivePromoPrice = activeSellingPrice;
  let promoProfitPerUnit = netProfitPerUnit;

  if (promoType === 'discount_pct') {
    const pct = Math.min(90, promoValue);
    effectivePromoPrice = activeSellingPrice * (1 - pct / 100);
    promoProfitPerUnit = effectivePromoPrice - hppPerUnit;
  } else if (promoType === 'buy_x_get_1') {
    const buyX = Math.max(1, Math.round(promoValue));
    effectivePromoPrice = (activeSellingPrice * buyX) / (buyX + 1);
    promoProfitPerUnit = effectivePromoPrice - hppPerUnit;
  } else {
    effectivePromoPrice = Math.max(0, activeSellingPrice - promoValue);
    promoProfitPerUnit = effectivePromoPrice - hppPerUnit;
  }

  const isPromoSafe = promoProfitPerUnit > 0;
  const volumeMultiplierNeeded =
    isPromoSafe && netProfitPerUnit > 0
      ? (netProfitPerUnit / promoProfitPerUnit).toFixed(1)
      : null;

  // Catatan Kas Harian
  const todaySoldUnits = Math.max(0, Number(activeProduct.todaySoldUnits) || 0);
  const todayRevenue = todaySoldUnits * activeSellingPrice;
  const todayModal = todaySoldUnits * hppPerUnit;
  const todayNetProfit = todaySoldUnits * netProfitPerUnit;
  const todayProgressPct =
    dailyUnitsNeeded > 0 ? Math.min(100, Math.round((todaySoldUnits / dailyUnitsNeeded) * 100)) : 0;

  const metricsSummary = {
    totalModal,
    hppPerUnit,
    activeSellingPrice,
    netProfitPerUnit,
    profitMarginPct,
    ojolPrice,
    dailyUnitsNeeded,
    dailyActualNetProfit,
    envStock40,
    envSaving35,
    envZakat10,
    envPersonal15,
  };

  // ==========================================================================
  // DAFTAR 6 FITUR UTAMA DI BERANDA
  // ==========================================================================
  const featureList = [
    {
      id: 'hpp',
      title: 'Kalkulator Modal & HPP',
      desc: 'Rincian bahan baku, kemasan & modal bersih per porsi.',
      stat: `${formatRp(hppPerUnit)} / ${activeProduct.unitLabel}`,
      accent: 'text-amber-300',
      badgeBg: 'bg-amber-400/15 border-amber-400/30',
      icon: Calculator,
    },
    {
      id: 'pricing',
      title: 'Strategi Harga & Ojol',
      desc: '4 opsi harga otomatis, harga aman aplikasi & paket isi 5.',
      stat: `${formatRp(activeSellingPrice)} (${profitMarginPct.toFixed(0)}%)`,
      accent: 'text-emerald-300',
      badgeBg: 'bg-emerald-400/15 border-emerald-400/30',
      icon: Tag,
    },
    {
      id: 'target',
      title: 'Target & 4 Amplop Kas',
      desc: 'Kuota laku harian & bagi hasil otomatis 4 pos keuangan.',
      stat: `${dailyUnitsNeeded} ${activeProduct.unitLabel}/hari`,
      accent: 'text-cyan-300',
      badgeBg: 'bg-cyan-400/15 border-cyan-400/30',
      icon: Target,
    },
    {
      id: 'bep',
      title: 'Cek Balik Modal (BEP)',
      desc: 'Hitung kapan modal alat & sewa lapak kembali lunas.',
      stat: `BEP ${bepDays} hari`,
      accent: 'text-indigo-300',
      badgeBg: 'bg-indigo-400/15 border-indigo-400/30',
      icon: Scale,
    },
    {
      id: 'promo',
      title: 'Uji Promo Anti-Boncos',
      desc: 'Simulasi diskon & Beli X Gratis 1 sebelum pasang promo.',
      stat: isPromoSafe ? `Untung ${formatRp(promoProfitPerUnit)}` : 'AWAS MINUS',
      accent: isPromoSafe ? 'text-emerald-300' : 'text-rose-300',
      badgeBg: isPromoSafe
        ? 'bg-emerald-400/15 border-emerald-400/30'
        : 'bg-rose-500/20 border-rose-400/40',
      icon: Percent,
    },
    {
      id: 'tracker',
      title: 'Catat Laku Hari Ini',
      desc: 'Pantau realisasi penjualan & laba bersih harian 1-klik.',
      stat: `${todaySoldUnits}/${dailyUnitsNeeded} ${activeProduct.unitLabel}`,
      accent: 'text-amber-300',
      badgeBg: 'bg-amber-400/15 border-amber-400/30',
      icon: ClipboardCheck,
    },
  ];

  const openFeature = (featureId) => {
    setAnimDir('right');
    setActiveView(featureId);
  };

  const goHome = () => {
    setAnimDir('left');
    setActiveView('home');
  };

  const currentFeatureIdx = featureList.findIndex((f) => f.id === activeView);

  const goAdjacentFeature = (step) => {
    const nextIdx = currentFeatureIdx + step;
    if (nextIdx < 0 || nextIdx >= featureList.length) return;
    setAnimDir(step > 0 ? 'right' : 'left');
    setActiveView(featureList[nextIdx].id);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between pb-8">
      <header className="sticky top-0 z-30 bg-[#071329]/90 backdrop-blur-xl border-b border-white/10 no-print">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-400 flex items-center justify-center text-slate-950 shadow-md group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm sm:text-base font-extrabold tracking-tight text-white">
                  CUANPRO <span className="text-amber-400">2027</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-amber-300 font-bold">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate max-w-[160px] sm:max-w-xs">
                {user.name}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {activeView !== 'home' && (
              <button
                type="button"
                onClick={goHome}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 transition-all"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-amber-300" />
                <span>Menu Utama</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-xs font-bold text-amber-300 flex items-center gap-1.5 transition-all"
              title="Cetak Laporan PDF"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Laporan PDF</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-300 transition-all"
              title="Keluar Akun"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 pb-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {products.map((prod) => {
            const isSelected = prod.id === activeProduct.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setActiveId(prod.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {prod.name}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsNewModalOpen(true)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-400/25 flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Produk Baru</span>
          </button>

          {products.length > 1 && (
            <button
              type="button"
              onClick={handleDeleteProduct}
              className="p-1.5 rounded-xl bg-rose-500/10 text-rose-300 border border-rose-400/20 hover:bg-rose-500/25 shrink-0"
              title="Hapus produk ini"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto px-4 pt-5 flex-1 no-print">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-5">
          <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] sm:text-xs font-medium text-slate-400 block">
              HPP per {activeProduct.unitLabel}
            </span>
            <strong className="text-sm sm:text-xl font-extrabold text-amber-300 block mt-0.5 truncate">
              {formatRp(hppPerUnit)}
            </strong>
            <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">
              Modal {formatRp(totalModal)} / {batchYield} {activeProduct.unitLabel}
            </span>
          </div>

          <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] sm:text-xs font-medium text-slate-400 block">
              Harga Jual & Untung
            </span>
            <strong className="text-sm sm:text-xl font-extrabold text-emerald-300 block mt-0.5 truncate">
              {formatRp(activeSellingPrice)}
            </strong>
            <span className="text-[10px] text-emerald-300/90 hidden sm:block mt-0.5">
              Laba {formatRp(netProfitPerUnit)} ({profitMarginPct.toFixed(0)}%)
            </span>
          </div>

          <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] sm:text-xs font-medium text-slate-400 block">
              Target Laku Harian
            </span>
            <strong className="text-sm sm:text-xl font-extrabold text-cyan-300 block mt-0.5">
              {dailyUnitsNeeded}{' '}
              <span className="text-xs font-semibold">{activeProduct.unitLabel}</span>
            </strong>
            <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">
              Omzet {formatRp(dailyRevenue)}/hari
            </span>
          </div>
        </div>

        {activeView === 'home' && (
          <div
            key="view-home"
            className={animDir === 'left' ? 'animate-slide-left' : 'animate-slide-right'}
          >
            <div className="flex items-center justify-between mb-3.5">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-white">
                  Pilih Fitur Analisis Usaha
                </h2>
                <p className="text-xs text-slate-400">
                  Klik salah satu menu di bawah untuk menghitung strategi{' '}
                  <strong className="text-slate-200">{activeProduct.name}</strong>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {featureList.map((feat) => {
                const Icon = feat.icon;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => openFeature(feat.id)}
                    className="group text-left bg-white/[0.05] hover:bg-white/[0.09] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 rounded-3xl p-4 sm:p-5 transition-all flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-950/70 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                          <Icon className={`w-5 h-5 ${feat.accent}`} />
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full border ${feat.badgeBg} ${feat.accent}`}
                        >
                          {feat.stat}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-amber-300 transition-colors">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{feat.desc}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-slate-300 group-hover:text-white">
                      <span>Buka Alat Hitung</span>
                      <ChevronRight className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeView !== 'home' && (
          <div className="flex items-center justify-between gap-2 mb-4 bg-slate-950/60 p-2 rounded-2xl border border-white/10">
            <button
              type="button"
              onClick={goHome}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-extrabold text-white flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
              <span>Beranda</span>
            </button>

            <span className="text-xs sm:text-sm font-extrabold text-amber-300 truncate">
              {featureList[currentFeatureIdx]?.title}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => goAdjacentFeature(-1)}
                disabled={currentFeatureIdx <= 0}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 disabled:opacity-30 disabled:pointer-events-none"
                title="Fitur Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goAdjacentFeature(1)}
                disabled={currentFeatureIdx >= featureList.length - 1}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 disabled:opacity-30 disabled:pointer-events-none"
                title="Fitur Berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeView === 'hpp' && (
          <div
            key="view-hpp"
            className={`space-y-4 ${
              animDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-white mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-400" />
                <span>Identitas & Kapasitas Produksi</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Produk
                  </label>
                  <input
                    type="text"
                    value={activeProduct.name}
                    onChange={(e) => updateProduct('name', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Jumlah Jadi (1x Masak/Beli)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={activeProduct.batchYield}
                    onChange={(e) => updateProduct('batchYield', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-emerald-300 focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Satuan Jual
                  </label>
                  <input
                    type="text"
                    value={activeProduct.unitLabel}
                    onChange={(e) => updateProduct('unitLabel', e.target.value)}
                    placeholder="porsi / cup / boks / pcs"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm sm:text-base font-extrabold text-white">
                  Rincian Belanja Bahan, Kemasan & Operasional
                </h3>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="px-3 py-1.5 rounded-xl bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold flex items-center gap-1 hover:bg-emerald-400/30"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Baris</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {activeProduct.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                      placeholder="Nama bahan / kemasan"
                      className="flex-1 px-3 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
                    />
                    <input
                      type="number"
                      min="0"
                      step="500"
                      value={item.cost}
                      onChange={(e) => handleItemChange(item.id, 'cost', Number(e.target.value))}
                      className="w-28 sm:w-36 px-3 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-xs sm:text-sm font-extrabold text-amber-300 text-right focus:outline-none focus:border-amber-400"
                    />
                    {activeProduct.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2.5 rounded-xl bg-rose-500/15 text-rose-300 hover:bg-rose-500/30 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-xs text-slate-400 block">Total Modal 1x Produksi</span>
                  <strong className="text-base sm:text-xl font-extrabold text-white">
                    {formatRp(totalModal)}
                  </strong>
                </div>
                <div className="p-3.5 rounded-2xl bg-amber-400/15 border border-amber-400/30">
                  <span className="text-xs text-amber-200 block">
                    Modal Bersih (HPP) per {activeProduct.unitLabel}
                  </span>
                  <strong className="text-base sm:text-xl font-extrabold text-amber-300">
                    {formatRp(hppPerUnit)}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'pricing' && (
          <div
            key="view-pricing"
            className={`space-y-4 ${
              animDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-white mb-1 flex items-center gap-2">
                <Tag className="w-5 h-5 text-emerald-400" />
                <span>Pilih Strategi Harga Jual (Otomatis Bulat Rp 500)</span>
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Semua harga saran dibulatkan ke kelipatan Rp 500 agar kembalian tunai di lapak cepat.
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-4">
                {[
                  { id: 'hemat', label: 'Hemat (+30%)', price: priceHemat, desc: 'Cepat laku & ramai' },
                  { id: 'ideal', label: 'Ideal (+50%)', price: priceIdeal, desc: 'Paling seimbang' },
                  {
                    id: 'premium',
                    label: 'Premium (+80%)',
                    price: pricePremium,
                    desc: 'Margin tebal',
                  },
                  {
                    id: 'custom',
                    label: 'Atur Sendiri',
                    price: priceCustom,
                    desc: 'Tentukan manual',
                  },
                ].map((opt) => {
                  const isSelected = activeProduct.priceTier === opt.id;
                  const unitProfit = opt.price - hppPerUnit;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateProduct('priceTier', opt.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'bg-emerald-400/15 border-emerald-400 shadow-md'
                          : 'bg-slate-950/50 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <span className="text-[11px] font-bold text-slate-300 block">
                        {opt.label}
                      </span>
                      <strong className="text-base sm:text-lg font-extrabold text-white block my-0.5">
                        {formatRp(opt.price)}
                      </strong>
                      <span
                        className={`text-[11px] font-semibold block ${
                          unitProfit > 0 ? 'text-emerald-300' : 'text-rose-400'
                        }`}
                      >
                        Untung: {formatRp(unitProfit)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeProduct.priceTier === 'custom' && (
                <div className="mb-4 p-3.5 rounded-2xl bg-slate-950/60 border border-amber-400/30">
                  <label className="block text-xs font-semibold text-amber-300 mb-1">
                    Masukkan Harga Jual Sendiri (Rp)
                  </label>
                  <input
                    type="number"
                    min="500"
                    step="500"
                    value={activeProduct.customPrice}
                    onChange={(e) => updateProduct('customPrice', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm font-extrabold text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-slate-950/65 border border-white/10">
                  <div className="flex items-center gap-2 text-amber-300 text-xs font-extrabold mb-1">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Harga Aman Ojol / Marketplace</span>
                  </div>
                  <strong className="text-xl font-black text-white block">
                    {formatRp(ojolPrice)}
                  </strong>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Sudah termasuk komisi aplikasi 20% + biaya layanan Rp 1.500 agar untung bersih tetap{' '}
                    {formatRp(netProfitPerUnit)}.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/65 border border-white/10">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-extrabold mb-1">
                    <Layers className="w-4 h-4" />
                    <span>Paket Bundling Isi 5 (Diskon 8%)</span>
                  </div>
                  <strong className="text-xl font-black text-white block">
                    {formatRp(bundling5Price)}
                  </strong>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Cocok untuk pesanan keluarga/bukber. Laba bersih per paket:{' '}
                    <strong className="text-emerald-300">{formatRp(bundling5Profit)}</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'target' && (
          <div
            key="view-target"
            className={`space-y-4 ${
              animDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                <span>Simulasi Target Laba & Kuota Laku Harian</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Target Laba Bersih (Rp)
                  </label>
                  <input
                    type="number"
                    min="50000"
                    step="50000"
                    value={activeProduct.targetNetProfit}
                    onChange={(e) => updateProduct('targetNetProfit', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-emerald-300 focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Jumlah Hari Jualan (Hari)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={activeProduct.sellingDays}
                    onChange={(e) => updateProduct('sellingDays', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Wajib Laku / Hari</span>
                  <strong className="text-sm sm:text-base font-extrabold text-cyan-300">
                    {dailyUnitsNeeded} {activeProduct.unitLabel}
                  </strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Omzet Harian</span>
                  <strong className="text-sm sm:text-base font-extrabold text-white">
                    {formatRp(dailyRevenue)}
                  </strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Total Omzet</span>
                  <strong className="text-sm sm:text-base font-extrabold text-emerald-300">
                    {formatRp(totalRevenue)}
                  </strong>
                </div>
              </div>
            </div>

            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-amber-400" />
                  <span>Pembagian Otomatis 4 Amplop Laba Harian</span>
                </h3>
                <span className="text-xs font-bold text-emerald-300">
                  {formatRp(dailyActualNetProfit)}/hari
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    pct: '40%',
                    title: 'Tambah Stok & Alat',
                    val: envStock40,
                    color: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
                  },
                  {
                    pct: '35%',
                    title: 'Tabungan Aman Usaha',
                    val: envSaving35,
                    color: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
                  },
                  {
                    pct: '10%',
                    title: 'Zakat & Sedekah',
                    val: envZakat10,
                    color: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
                  },
                  {
                    pct: '15%',
                    title: 'Kebutuhan Pribadi',
                    val: envPersonal15,
                    color: 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300',
                  },
                ].map((env) => (
                  <div key={env.title} className={`p-3.5 rounded-2xl border ${env.color}`}>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-slate-200">{env.title}</span>
                      <span>{env.pct}</span>
                    </div>
                    <strong className="text-base sm:text-lg font-black text-white">
                      {formatRp(env.val)}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'bep' && (
          <div
            key="view-bep"
            className={`space-y-4 ${
              animDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-white mb-1 flex items-center gap-2">
                <Scale className="w-5 h-5 text-indigo-400" />
                <span>Kalkulator Balik Modal (BEP) & Beban Sewa</span>
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Pastikan laba bersih per {activeProduct.unitLabel} ({formatRp(netProfitPerUnit)}) sanggup menutup biaya alat dan sewa tempat.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Modal Alat, Gerobak & Perlengkapan Awal (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    value={activeProduct.equipmentCost}
                    onChange={(e) => updateProduct('equipmentCost', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Biaya Sewa Lapak / Listrik Tetap per Bulan (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    value={activeProduct.monthlyRent}
                    onChange={(e) => updateProduct('monthlyRent', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-indigo-300 focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-xs text-slate-400 block">Setoran Khusus Sewa</span>
                  <strong className="text-lg font-extrabold text-white block mt-0.5">
                    {dailyRentUnits} {activeProduct.unitLabel}/hari
                  </strong>
                  <span className="text-[11px] text-slate-400">
                    Untuk bayar sewa {formatRp(monthlyRent)}/bln
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-xs text-slate-400 block">Total Penjualan BEP</span>
                  <strong className="text-lg font-extrabold text-amber-300 block mt-0.5">
                    {bepTotalUnits} {activeProduct.unitLabel}
                  </strong>
                  <span className="text-[11px] text-slate-400">
                    Tutup modal alat + sewa bulan ke-1
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-400/15 border border-emerald-400/30">
                  <span className="text-xs text-emerald-200 block">Estimasi Balik Modal</span>
                  <strong className="text-lg font-extrabold text-emerald-300 block mt-0.5">
                    Hari ke-{bepDays}
                  </strong>
                  <span className="text-[11px] text-emerald-200/80">
                    Jika laku {dailyUnitsNeeded} {activeProduct.unitLabel}/hari
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'promo' && (
          <div
            key="view-promo"
            className={`space-y-4 ${
              animDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                    <Percent className="w-5 h-5 text-emerald-400" />
                    <span>Simulator Promo Anti-Boncos</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Uji skema diskon sebelum dipasang agar tidak kerja capek tapi rugi.
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    isPromoSafe
                      ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                  }`}
                >
                  {isPromoSafe ? 'MASIH UNTUNG' : 'BONCOS / MINUS'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Jenis Skema Promo
                  </label>
                  <select
                    value={promoType}
                    onChange={(e) => updateProduct('promoType', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="discount_pct">Diskon Persentase (%)</option>
                    <option value="buy_x_get_1">Beli X Gratis 1</option>
                    <option value="voucher_rp">Potongan Harga Langsung (Rp)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {promoType === 'discount_pct'
                      ? 'Besar Diskon (%)'
                      : promoType === 'buy_x_get_1'
                      ? 'Beli Berapa Sebelum Gratis 1?'
                      : 'Nominal Potongan (Rp)'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={promoValue}
                    onChange={(e) => updateProduct('promoValue', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs mb-4">
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Harga Efektif Promo</span>
                  <strong className="text-sm sm:text-base font-extrabold text-white">
                    {formatRp(effectivePromoPrice)}
                  </strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Modal / HPP</span>
                  <strong className="text-sm sm:text-base font-extrabold text-amber-300">
                    {formatRp(hppPerUnit)}
                  </strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Sisa Laba / Unit</span>
                  <strong
                    className={`text-sm sm:text-base font-extrabold ${
                      isPromoSafe ? 'text-emerald-300' : 'text-rose-400'
                    }`}
                  >
                    {formatRp(promoProfitPerUnit)}
                  </strong>
                </div>
              </div>

              {isPromoSafe ? (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-xs text-emerald-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Promo ini aman dijalankan. Agar total keuntungan harian minimal sama seperti hari normal, penjualan saat promo perlu naik sekitar{' '}
                    <strong>{volumeMultiplierNeeded}x lipat</strong>.
                  </span>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Peringatan Boncos:</strong> Harga setelah promo lebih rendah dari HPP ({formatRp(hppPerUnit)}). Kurangi besar diskon atau naikkan syarat pembelian agar tidak nombok!
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'tracker' && (
          <div
            key="view-tracker"
            className={`space-y-4 ${
              animDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-amber-400" />
                    <span>Catatan Penjualan Hari Ini</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Klik tombol tambah setiap kali ada dagangan terjual untuk memantau progres target.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateProduct('todaySoldUnits', 0)}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-slate-300"
                >
                  Reset 0
                </button>
              </div>

              <div className="bg-slate-950/65 border border-white/10 rounded-2xl p-4 mb-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-300 font-semibold">
                    Terjual Hari Ini: <strong className="text-white">{todaySoldUnits}</strong> /{' '}
                    {dailyUnitsNeeded} {activeProduct.unitLabel}
                  </span>
                  <strong className="text-amber-300">{todayProgressPct}%</strong>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden mb-4">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${todayProgressPct}%` }}
                  />
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateProduct('todaySoldUnits', Math.max(0, todaySoldUnits - 1))
                    }
                    className="py-2.5 rounded-xl bg-rose-500/20 border border-rose-400/30 text-rose-200 font-extrabold text-sm hover:bg-rose-500/30"
                  >
                    -1
                  </button>
                  <button
                    type="button"
                    onClick={() => updateProduct('todaySoldUnits', todaySoldUnits + 1)}
                    className="py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-extrabold text-sm hover:brightness-105"
                  >
                    +1
                  </button>
                  <button
                    type="button"
                    onClick={() => updateProduct('todaySoldUnits', todaySoldUnits + 5)}
                    className="py-2.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm hover:brightness-105"
                  >
                    +5
                  </button>
                  <button
                    type="button"
                    onClick={() => updateProduct('todaySoldUnits', todaySoldUnits + 10)}
                    className="py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-extrabold text-sm hover:brightness-105"
                  >
                    +10
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Uang Masuk Laci</span>
                  <strong className="text-sm sm:text-base font-extrabold text-white">
                    {formatRp(todayRevenue)}
                  </strong>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Modal Belanja Besok</span>
                  <strong className="text-sm sm:text-base font-extrabold text-amber-300">
                    {formatRp(todayModal)}
                  </strong>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-400/15 border border-emerald-400/30">
                  <span className="text-emerald-200 block text-[11px]">Laba Bersih Hari Ini</span>
                  <strong className="text-sm sm:text-base font-extrabold text-emerald-300 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                    <span>{formatRp(todayNetProfit)}</span>
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-4xl w-full mx-auto px-4 mt-8 pt-4 border-t border-white/10 text-center text-xs text-slate-400 no-print">
        Dikembangkan oleh{' '}
        <a
          href="https://instagram.com/isidompet.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-300 font-semibold hover:underline"
        >
          @isidompet.in
        </a>{' '}
        • CUANPRO 2027
      </footer>

      <NewBusinessModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onAddProduct={handleAddProduct}
      />

      <PrintReport
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        product={activeProduct}
        metrics={metricsSummary}
        ownerName={user.name}
      />
    </div>
  );
}