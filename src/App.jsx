import React, { useState, useEffect, useRef } from 'react';
import {
  Flame,
  Megaphone,
  MessageCircle,
  Award,
  Plus,
  Trash2,
  Printer,
  LogOut,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Store,
  MapPin,
  Clock,
  Sparkles,
  Bot,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Gift,
  Users,
  ShieldCheck,
} from 'lucide-react';
import AuthScreen from './components/AuthScreen';
import { NewCampaignModal, PrintPosterModal, formatRp } from './components/ActionModals';
import {
  BUSINESS_CATEGORIES,
  LOCATION_TYPES,
  HOOK_STRATEGIES,
  DAILY_CHECKLIST_ITEMS,
  INITIAL_CAMPAIGNS,
  generateSignboardHooks,
  generateWhatsappScripts,
} from './data/presets';

export default function App() {
  const [user, setUser] = useState(null);
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [activeId, setActiveId] = useState(INITIAL_CAMPAIGNS[0].id);

  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState('right');

  const [copiedKey, setCopiedKey] = useState('');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  useEffect(() => {
    const savedSession = localStorage.getItem('larispro_2027_session');
    if (savedSession) {
      try {
        const parsedUser = JSON.parse(savedSession);
        setUser(parsedUser);
      } catch {
        localStorage.removeItem('larispro_2027_session');
      }
    }
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    const storageKey = `larispro_2027_data_${user.email}`;
    const savedData = localStorage.getItem(storageKey);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCampaigns(parsed);
          setActiveId(parsed[0].id);
          return;
        }
      } catch {
        // fallback ke default
      }
    }
    setCampaigns(INITIAL_CAMPAIGNS);
    setActiveId(INITIAL_CAMPAIGNS[0].id);
  }, [user]);

  useEffect(() => {
    if (!user?.email) return;
    const storageKey = `larispro_2027_data_${user.email}`;
    localStorage.setItem(storageKey, JSON.stringify(campaigns));
  }, [campaigns, user]);

  const handleLogout = () => {
    localStorage.removeItem('larispro_2027_session');
    setUser(null);
  };

  if (!user) {
    return <AuthScreen onLoginSuccess={(u) => setUser(u)} />;
  }

  const activeCampaign = campaigns.find((c) => c.id === activeId) || campaigns[0];

  const updateField = (field, value) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === activeCampaign.id ? { ...c, [field]: value } : c))
    );
  };

  const toggleChecklist = (chkId) => {
    const current = activeCampaign.checklistDone || [];
    const exists = current.includes(chkId);
    const updated = exists ? current.filter((id) => id !== chkId) : [...current, chkId];
    updateField('checklistDone', updated);
  };

  const handleAddCampaign = (newCamp) => {
    setCampaigns((prev) => [...prev, newCamp]);
    setActiveId(newCamp.id);
    goToSlide(0);
  };

  const handleDeleteCampaign = () => {
    if (campaigns.length <= 1) return;
    const filtered = campaigns.filter((c) => c.id !== activeCampaign.id);
    setCampaigns(filtered);
    setActiveId(filtered[0].id);
  };

  const goToSlide = (index) => {
    if (index < 0 || index > 2 || index === activeSlide) return;
    setSlideDir(index > activeSlide ? 'right' : 'left');
    setActiveSlide(index);
  };

  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 55 && activeSlide < 2) {
      goToSlide(activeSlide + 1);
    } else if (distance < -55 && activeSlide > 0) {
      goToSlide(activeSlide - 1);
    }
  };

  const handleCopyText = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const sellingPrice = Math.max(0, Number(activeCampaign.sellingPrice) || 0);
  const hpp = Math.max(0, Number(activeCampaign.hpp) || 0);
  const grossProfitPerUnit = Math.max(0, sellingPrice - hpp);

  const maxSafeHookBudget = Math.floor((grossProfitPerUnit * 0.4) / 500) * 500;
  const remainingProfitAfterHook = Math.max(0, grossProfitPerUnit - maxSafeHookBudget);

  const targetDailyRev = Math.max(0, Number(activeCampaign.targetDailyRevenue) || 0);
  const dailyBuyersNeeded = sellingPrice > 0 ? Math.ceil(targetDailyRev / sellingPrice) : 0;

  const doneCount = (activeCampaign.checklistDone || []).length;
  const magnetScore = Math.min(100, Math.round((doneCount / DAILY_CHECKLIST_ITEMS.length) * 100));

  const stampBuyCount = Math.max(2, Number(activeCampaign.stampBuyCount) || 5);
  const totalStampRevenue = sellingPrice * stampBuyCount;
  const totalStampCost = hpp * (stampBuyCount + 1);
  const stampNetProfit = totalStampRevenue - totalStampCost;
  const isStampSafe = stampNetProfit > 0 && stampNetProfit >= grossProfitPerUnit * 1.5;

  const signboardHooks = generateSignboardHooks(activeCampaign, maxSafeHookBudget);
  const waScripts = generateWhatsappScripts(activeCampaign, maxSafeHookBudget);

  const catObj = BUSINESS_CATEGORIES.find((c) => c.id === activeCampaign.category);
  const locObj = LOCATION_TYPES.find((l) => l.id === activeCampaign.locationType);
  const aiMasterPrompt = `Bertindaklah sebagai praktisi pemasaran UMKM lapangan seperti gaya @isidompet.in (bahasa Indonesia praktis, membumi, tanpa teori rumit, fokus perputaran kas cepat).

Data Usaha Saya:
- Produk: ${activeCampaign.productName} (${catObj?.label || ''})
- Lokasi Jualan: ${locObj?.label || ''} (${activeCampaign.locationNote})
- Harga Jual: ${formatRp(sellingPrice)} | Modal/HPP: ${formatRp(hpp)}
- Batas Aman Biaya Promo per Order: ${formatRp(maxSafeHookBudget)}
- Jam Buka & Stok Harian: ${activeCampaign.openHours} (${activeCampaign.dailyQuota} porsi/hari)

Tolong buatkan:
1. 3 ide promo pancingan keramaian sekitar lokasi yang biayanya TIDAK melebihi ${formatRp(maxSafeHookBudget)} per transaksi.
2. 2 ide konten video pendek 7 detik (tanpa perlu tampil wajah) untuk Reels/TikTok/WA Story agar warga sekitar penasaran mampir hari ini.
3. 1 kalimat penawaran pamungkas saat pembeli membayar di kasir agar mereka mau beli ulang besok.`;

  const slidesMeta = [
    { id: 0, title: '1. Magnet Lapak', short: 'Magnet Lapak', icon: Megaphone },
    { id: 1, title: '2. Skrip WA Laris', short: 'Skrip WA', icon: MessageCircle },
    { id: 2, title: '3. Pelanggan Balik & AI', short: 'Repeat & AI', icon: Award },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between pb-8">
      <header className="sticky top-0 z-30 bg-[#071329]/85 backdrop-blur-xl border-b border-white/10 no-print">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-400 flex items-center justify-center text-slate-950 shadow-lg">
              <Flame className="w-5 h-5 fill-slate-950/20" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-white">
                  LARISPRO <span className="text-amber-400">2027</span>
                </h1>
                <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 font-semibold">
                  Mesin Pembeli
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate max-w-[160px] sm:max-w-xs">
                Halo, {user.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-amber-300 flex items-center gap-1.5 transition-all"
              title="Cetak Poster Lapak & Rencana"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Cetak Poster</span>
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
          {campaigns.map((camp) => {
            const isSelected = camp.id === activeCampaign.id;
            return (
              <button
                key={camp.id}
                type="button"
                onClick={() => setActiveId(camp.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {camp.productName}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsNewModalOpen(true)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-400/25 flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Produk</span>
          </button>

          {campaigns.length > 1 && (
            <button
              type="button"
              onClick={handleDeleteCampaign}
              className="p-1.5 rounded-xl bg-rose-500/10 text-rose-300 border border-rose-400/20 hover:bg-rose-500/25 shrink-0"
              title="Hapus produk ini"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </header>

      <main
        className="max-w-4xl w-full mx-auto px-4 pt-4 flex-1 no-print"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* 3 Kotak Ringkasan Live */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-4">
          <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-400 block">
              Batas Aman Umpan
            </span>
            <strong className="text-sm sm:text-xl font-extrabold text-amber-300 block mt-0.5 truncate">
              {formatRp(maxSafeHookBudget)}
            </strong>
            <span className="text-[10px] text-emerald-300/90 hidden sm:block mt-0.5">
              Sisa untung: {formatRp(remainingProfitAfterHook)}/unit
            </span>
          </div>

          <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-400 block">
              Target Pembeli
            </span>
            <strong className="text-sm sm:text-xl font-extrabold text-emerald-300 block mt-0.5">
              {dailyBuyersNeeded} <span className="text-xs font-semibold">org/hari</span>
            </strong>
            <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">
              Untuk omzet {formatRp(targetDailyRev)}
            </span>
          </div>

          <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-400 block">
              Skor Magnet Lapak
            </span>
            <strong className="text-sm sm:text-xl font-extrabold text-cyan-300 block mt-0.5">
              {magnetScore}% <span className="text-xs font-semibold">Siap</span>
            </strong>
            <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">
              {doneCount}/{DAILY_CHECKLIST_ITEMS.length} aksi harian selesai
            </span>
          </div>
        </div>

        {/* Navigasi Tab 3 Slide */}
        <div className="flex items-center justify-between gap-2 mb-4 bg-slate-950/60 p-1.5 rounded-2xl border border-white/10">
          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            className="p-2 rounded-xl text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Slide Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-3 gap-1.5 flex-1">
            {slidesMeta.map((s) => {
              const Icon = s.icon;
              const isCurrent = activeSlide === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(s.id)}
                  className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                    isCurrent
                      ? 'bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 shadow-lg'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="sm:hidden">{s.short}</span>
                  <span className="hidden sm:inline">{s.title}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            disabled={activeSlide === 2}
            className="p-2 rounded-xl text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Slide Berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* SLIDE 1 */}
        {activeSlide === 0 && (
          <div
            key="slide-0"
            className={`space-y-4 ${
              slideDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                    <Store className="w-5 h-5 text-amber-400" />
                    <span>Data Lapak & Kunci Margin Umpan</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Isi harga jual & modal agar promo penarik pembeli tidak memakan modal Anda.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Produk / Menu Utama
                  </label>
                  <input
                    type="text"
                    value={activeCampaign.productName}
                    onChange={(e) => updateField('productName', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-bold text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Tipe Lokasi Jualan
                  </label>
                  <select
                    value={activeCampaign.locationType}
                    onChange={(e) => updateField('locationType', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                  >
                    {LOCATION_TYPES.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Harga Jual Normal
                    </label>
                    <input
                      type="number"
                      min="500"
                      step="500"
                      value={activeCampaign.sellingPrice}
                      onChange={(e) => updateField('sellingPrice', Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-emerald-300 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Modal / HPP per Unit
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="100"
                      value={activeCampaign.hpp}
                      onChange={(e) => updateField('hpp', Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-amber-300 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Target Omzet Harian (Rp)
                  </label>
                  <input
                    type="number"
                    min="10000"
                    step="10000"
                    value={activeCampaign.targetDailyRevenue}
                    onChange={(e) => updateField('targetDailyRevenue', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-extrabold text-cyan-300 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {locObj && (
                <div className="mt-3.5 p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/25 flex items-start gap-2.5 text-xs text-cyan-200">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Kunci Lokasi ({locObj.label}):</strong> {locObj.tip}
                  </span>
                </div>
              )}
            </div>

            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <h3 className="text-sm sm:text-base font-extrabold text-white mb-3 flex items-center gap-2">
                <Gift className="w-4 h-4 text-emerald-400" />
                <span>Pilih Jenis Umpan Pemikat Keramaian</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {HOOK_STRATEGIES.map((st) => {
                  const selected = activeCampaign.hookStrategy === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => updateField('hookStrategy', st.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all ${
                        selected
                          ? 'bg-amber-400/15 border-amber-400 shadow-md'
                          : 'bg-slate-950/50 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs sm:text-sm font-extrabold text-white">
                          {st.title}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-semibold shrink-0">
                          {st.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{st.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    3 Kalimat Papan Depan Lapak (Siap Tulis / Cetak)
                  </span>
                  <span className="text-[11px] text-slate-400">Klik untuk salin</span>
                </div>

                {signboardHooks.map((item, idx) => {
                  const key = `sign-${idx}`;
                  const isCopied = copiedKey === key;
                  return (
                    <div
                      key={key}
                      className="p-3.5 rounded-2xl bg-slate-950/70 border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-semibold text-emerald-300 block mb-0.5">
                          {item.label}
                        </span>
                        <p className="text-xs sm:text-sm font-extrabold text-white tracking-wide">
                          "{item.text}"
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(key, item.text)}
                        className="p-2.5 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-slate-950 text-slate-200 transition-all shrink-0"
                        title="Salin kalimat papan"
                      >
                        {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2 */}
        {activeSlide === 1 && (
          <div
            key="slide-1"
            className={`space-y-4 ${
              slideDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 mb-1">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <span>Racik Skrip WhatsApp Pembawa Orderan</span>
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Ubah kondisi harian di bawah, seluruh skrip Status WA, Japri, & Grup otomatis menyesuaikan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Jam Buka / Batas PO
                  </label>
                  <div className="relative">
                    <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={activeCampaign.openHours}
                      onChange={(e) => updateField('openHours', e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950/60 border border-white/15 text-xs font-bold text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kuota Stok Hari Ini (Porsi)
                  </label>
                  <input
                    type="number"
                    min="5"
                    value={activeCampaign.dailyQuota}
                    onChange={(e) => updateField('dailyQuota', Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/60 border border-white/15 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Momentum / Kondisi Hari Ini
                  </label>
                  <select
                    value={activeCampaign.moodTrigger}
                    onChange={(e) => updateField('moodTrigger', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/15 text-xs font-bold text-white focus:outline-none focus:border-emerald-400"
                  >
                    <option value="baru_matang">Baru Matang / Fresh Racik</option>
                    <option value="panas">Cuaca Panas Terik</option>
                    <option value="hujan">Sore Adem / Hujan</option>
                    <option value="po_acara">Open PO Acara / Bukber / Kantor</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Patokan Lokasi & Aturan Ongkir
                </label>
                <input
                  type="text"
                  value={activeCampaign.locationNote}
                  onChange={(e) => updateField('locationNote', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950/60 border border-white/15 text-xs text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {[
              {
                key: 'wa-status',
                title: '1. Skrip Status WA Jam Lapar (Anti-Hard Selling)',
                badge: 'Posting 1 Jam Sebelum Ramai',
                text: waScripts.statusWa,
              },
              {
                key: 'wa-japri',
                title: '2. Skrip Japri Pelanggan Lama (Pemicu Beli Ulang)',
                badge: 'Konversi Tertinggi',
                text: waScripts.japriLama,
              },
              {
                key: 'wa-grup',
                title: '3. Skrip Penawaran Grup RT / Kantor / Panitia',
                badge: 'Jaring Orderan Banyak',
                text: waScripts.grupPenawaran,
              },
            ].map((script) => {
              const isCopied = copiedKey === script.key;
              return (
                <div
                  key={script.key}
                  className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-white">
                        {script.title}
                      </h3>
                      <span className="text-[10px] text-emerald-300 font-semibold">
                        {script.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyText(script.key, script.text)}
                        className="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 hover:brightness-105"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin Teks</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(script.text)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold flex items-center gap-1 hover:bg-emerald-500/30"
                      >
                        <span>Kirim WA</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 bg-slate-950/65 p-3.5 rounded-2xl border border-white/10 leading-relaxed">
                    {script.text}
                  </pre>
                </div>
              );
            })}
          </div>
        )}

        {/* SLIDE 3 */}
        {activeSlide === 2 && (
          <div
            key="slide-2"
            className={`space-y-4 ${
              slideDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-400" />
                    <span>Simulator Kartu Stempel Pelanggan Balik</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Ikat pembeli pertama agar kembali lagi dengan skema Beli X Gratis 1 yang aman.
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                    isStampSafe
                      ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                  }`}
                >
                  {isStampSafe ? 'AMAN & UNTUNG' : 'RAWAN BONCOS'}
                </span>
              </div>

              <div className="bg-slate-950/60 p-4 rounded-2xl border border-white/10 mb-3">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-300 font-semibold">
                    Syarat Pembelian Sebelum Gratis 1 Porsi:
                  </span>
                  <strong className="text-base text-amber-300 font-extrabold">
                    Beli {stampBuyCount}x Gratis 1
                  </strong>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={stampBuyCount}
                  onChange={(e) => updateField('stampBuyCount', Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>2x (Cepat balik)</span>
                  <span>5x (Ideal UMKM)</span>
                  <span>12x (Margin tebal)</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-slate-950/50 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Uang Masuk ({stampBuyCount}x)</span>
                  <strong className="text-sm text-white font-extrabold">
                    {formatRp(totalStampRevenue)}
                  </strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/50 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">
                    Modal ({stampBuyCount + 1} Porsi)
                  </span>
                  <strong className="text-sm text-amber-300 font-extrabold">
                    {formatRp(totalStampCost)}
                  </strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/50 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Laba Bersih Akhir</span>
                  <strong
                    className={`text-sm font-extrabold ${
                      stampNetProfit > 0 ? 'text-emerald-300' : 'text-rose-400'
                    }`}
                  >
                    {formatRp(stampNetProfit)}
                  </strong>
                </div>
              </div>

              {!isStampSafe && (
                <div className="mt-3 p-3 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-xs text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    Geser syarat pembelian ke angka lebih tinggi (misal Beli 5x atau 6x Gratis 1) agar pemberian produk gratis tidak menggerus keuntungan Anda.
                  </span>
                </div>
              )}
            </div>

            <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Ceklis Wajib 15 Menit Sebelum Buka</span>
                </h3>
                <span className="text-xs font-bold text-cyan-300">
                  Skor: {magnetScore}%
                </span>
              </div>

              <div className="space-y-2">
                {DAILY_CHECKLIST_ITEMS.map((item) => {
                  const isDone = (activeCampaign.checklistDone || []).includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                        isDone
                          ? 'bg-emerald-500/15 border-emerald-400/40'
                          : 'bg-slate-950/50 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isDone ? 'text-emerald-400' : 'text-slate-600'
                        }`}
                      />
                      <div>
                        <span
                          className={`text-xs sm:text-sm font-bold block ${
                            isDone ? 'text-emerald-200 line-through' : 'text-white'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="text-[11px] text-slate-400 block mt-0.5">
                          {item.detail}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-400/15 via-slate-900/80 to-cyan-500/15 backdrop-blur-xl border border-amber-400/30 rounded-3xl p-4 sm:p-6">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2.5 rounded-2xl bg-amber-400/20 text-amber-300 shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-extrabold text-white">
                      Konsultasi Ide Konten & Promo via AI Gratis
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold">
                      GRATIS
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Data HPP, batas aman promo, dan lokasi lapak Anda sudah dirakit otomatis menjadi perintah khusus. Tinggal salin lalu buka Gemini atau ChatGPT gratis!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyText('ai-prompt', aiMasterPrompt)}
                  className="py-2.5 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all"
                >
                  {copiedKey === 'ai-prompt' ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Prompt Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-amber-300" />
                      <span>1. Salin Perintah AI</span>
                    </>
                  )}
                </button>

                <a
                  href="https://gemini.google.com/app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleCopyText('ai-prompt', aiMasterPrompt)}
                  className="py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md hover:brightness-105"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>2. Buka Gemini Gratis</span>
                </a>

                <a
                  href={`https://chatgpt.com/?q=${encodeURIComponent(aiMasterPrompt)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md hover:brightness-105"
                >
                  <span>Buka ChatGPT Gratis</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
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
        • Ekosistem Cuan UMKM Mikro
      </footer>

      <NewCampaignModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onAdd={handleAddCampaign}
      />

      <PrintPosterModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        campaign={activeCampaign}
        signboardHooks={signboardHooks}
        maxSafeHookBudget={maxSafeHookBudget}
        dailyBuyersNeeded={dailyBuyersNeeded}
      />
    </div>
  );
}