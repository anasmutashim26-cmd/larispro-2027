import React, { useState } from 'react';
import { X, Plus, Printer, Store, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CATEGORIES, LOCATION_TYPES } from '../data/presets';

export function formatRp(num) {
  const clean = Math.round(Number(num) || 0);
  return 'Rp ' + clean.toLocaleString('id-ID');
}

export function NewCampaignModal({ isOpen, onClose, onAdd }) {
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('minuman');
  const [locationType, setLocationType] = useState('jalan');
  const [sellingPrice, setSellingPrice] = useState(15000);
  const [hpp, setHpp] = useState(7500);

  if (!isOpen) return null;

  const handleCreate = (e) => {
    e.preventDefault();
    if (!productName.trim()) return;

    const selectedCat = BUSINESS_CATEGORIES.find((c) => c.id === category);
    onAdd({
      id: 'camp-' + Date.now(),
      productName: productName.trim(),
      category,
      locationType,
      sellingPrice: Math.max(1000, Number(sellingPrice) || 10000),
      hpp: Math.max(0, Number(hpp) || 5000),
      targetDailyRevenue: 300000,
      hookStrategy: 'early_bird',
      openHours: selectedCat ? selectedCat.peakHour : '15.00 - 18.00 WIB',
      dailyQuota: 30,
      moodTrigger: 'baru_matang',
      locationNote: 'Lokasi lapak utama (Bisa pesan WA, ongkir ditanggung pembeli)',
      stampBuyCount: 5,
      checklistDone: ['chk_sign'],
    });
    setProductName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-[#0d2147] border border-white/15 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl animate-slide-right">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Store className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-extrabold text-white">Tambah Produk / Lapak Baru</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleCreate} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Nama Produk / Menu Andalan
            </label>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Contoh: Dimsum Ayam Kukus Isi 4"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Bidang Usaha
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                {BUSINESS_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Tipe Lokasi Jualan
              </label>
              <select
                value={locationType}
                onChange={(e) => setLocationType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                {LOCATION_TYPES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Harga Jual (Rp)
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-bold text-emerald-300 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Modal / HPP (Rp)
              </label>
              <input
                type="number"
                min="0"
                step="100"
                value={hpp}
                onChange={(e) => setHpp(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm font-bold text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Simpan & Racik Strategi</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function PrintPosterModal({ isOpen, onClose, campaign, signboardHooks, maxSafeHookBudget, dailyBuyersNeeded }) {
  if (!isOpen || !campaign) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5 no-print">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Pratinjau Cetak Poster Lapak & Rencana Promosi
            </h3>
            <p className="text-xs text-slate-500">
              Siap dicetak (Print / Save as PDF) untuk ditempel di depan lapak Anda.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="border-4 border-slate-900 rounded-2xl p-6 text-center bg-amber-50 mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wider uppercase mb-3">
            PROMO & STOK TERBATAS HARI INI
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase leading-tight mb-2">
            {campaign.productName}
          </h2>
          <div className="text-3xl sm:text-4xl font-black text-emerald-700 my-3">
            {formatRp(campaign.sellingPrice)}
          </div>
          <p className="text-sm sm:text-base font-extrabold text-slate-900 bg-amber-300/70 py-2.5 px-4 rounded-xl border border-slate-900/20">
            {signboardHooks[1]?.text}
          </p>
          <p className="text-xs font-semibold text-slate-700 mt-3">
            Jam Buka: {campaign.openHours} • {campaign.locationNote}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-left text-xs bg-slate-100 p-4 rounded-2xl">
          <div>
            <span className="text-slate-500 block">Batas Aman Biaya Umpan</span>
            <strong className="text-sm text-slate-900">{formatRp(maxSafeHookBudget)} / order</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Target Pembeli Harian</span>
            <strong className="text-sm text-slate-900">{dailyBuyersNeeded} orang / hari</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Kartu Stempel Aman</span>
            <strong className="text-sm text-slate-900">Beli {campaign.stampBuyCount} Gratis 1</strong>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Diracik dengan LARISPRO 2027
          </span>
          <span>@isidompet.in</span>
        </div>
      </div>
    </div>
  );
}