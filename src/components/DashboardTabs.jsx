import React, { useState } from 'react';
import { X, Plus, Printer, Briefcase, CheckCircle2 } from 'lucide-react';
import { UNIVERSAL_TEMPLATES } from '../data/presets';

export function formatRp(num) {
  const clean = Math.round(Number(num) || 0);
  return 'Rp ' + clean.toLocaleString('id-ID');
}

export function NewBusinessModal({ isOpen, onClose, onAddProduct }) {
  const [selectedTplId, setSelectedTplId] = useState(UNIVERSAL_TEMPLATES[0].id);
  const [customName, setCustomName] = useState('');

  if (!isOpen) return null;

  const activeTpl =
    UNIVERSAL_TEMPLATES.find((t) => t.id === selectedTplId) || UNIVERSAL_TEMPLATES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const productName = customName.trim() || activeTpl.defaultProduct;
    onAddProduct({
      id: 'prod-' + Date.now(),
      name: productName,
      batchYield: activeTpl.batchYield,
      unitLabel: activeTpl.unitLabel,
      items: activeTpl.items.map((item, i) => ({
        ...item,
        id: `item-${Date.now()}-${i}`,
      })),
      priceTier: 'ideal',
      customPrice: 15000,
      targetNetProfit: 3000000,
      sellingDays: 25,
      equipmentCost: 500000,
      monthlyRent: 300000,
      promoType: 'discount_pct',
      promoValue: 15,
      todaySoldUnits: 0,
    });
    setCustomName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-[#0d2147] border border-white/15 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl animate-slide-right max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-extrabold text-white">Tambah Produk / Template Usaha</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              1. Pilih Bidang Usaha (Otomatis Isi Rincian Awal)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {UNIVERSAL_TEMPLATES.map((tpl) => {
                const isSelected = tpl.id === selectedTplId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTplId(tpl.id)}
                    className={`p-2.5 rounded-2xl border text-left transition-all flex items-center gap-2 ${
                      isSelected
                        ? 'bg-amber-400/20 border-amber-400 text-white shadow-md'
                        : 'bg-slate-950/50 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <span className="text-lg shrink-0">{tpl.icon}</span>
                    <span className="text-xs font-bold leading-tight">{tpl.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              2. Nama Produk Anda (Opsional)
            </label>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder={`Default: ${activeTpl.defaultProduct}`}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Buat & Mulai Hitung</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function PrintReport({ isOpen, onClose, product, metrics, ownerName }) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5 no-print">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Laporan HPP & Strategi Usaha
            </h3>
            <p className="text-xs text-slate-500">
              Siap dicetak atau disimpan menjadi file PDF.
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

        <div className="border-b-2 border-slate-900 pb-4 mb-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
              CUANPRO 2027 • LAPORAN RESMI USAHA
            </span>
            <h2 className="text-2xl font-black text-slate-950 mt-0.5">{product.name}</h2>
            <p className="text-xs text-slate-600">
              Pemilik: {ownerName} • Kapasitas Produksi: {product.batchYield} {product.unitLabel}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-500 block">HPP per {product.unitLabel}</span>
            <strong className="text-xl font-black text-slate-950">
              {formatRp(metrics.hppPerUnit)}
            </strong>
          </div>
        </div>

        <div className="mb-5">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
            Rincian Modal Produksi
          </h4>
          <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
            {product.items.map((item, idx) => (
              <div
                key={item.id}
                className={`flex justify-between px-3.5 py-2 ${
                  idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                }`}
              >
                <span className="text-slate-700">{item.name}</span>
                <strong className="text-slate-900">{formatRp(item.cost)}</strong>
              </div>
            ))}
            <div className="flex justify-between px-3.5 py-2.5 bg-slate-900 text-white font-bold">
              <span>Total Modal 1x Produksi ({product.batchYield} {product.unitLabel})</span>
              <span>{formatRp(metrics.totalModal)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5 text-xs">
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <span className="text-slate-600 block">Harga Jual Pilihan</span>
            <strong className="text-base font-black text-emerald-800">
              {formatRp(metrics.activeSellingPrice)}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
            <span className="text-slate-600 block">Laba Bersih / Unit</span>
            <strong className="text-base font-black text-amber-800">
              {formatRp(metrics.netProfitPerUnit)} ({metrics.profitMarginPct.toFixed(0)}%)
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
            <span className="text-slate-600 block">Harga Ojol / App</span>
            <strong className="text-base font-black text-slate-900">
              {formatRp(metrics.ojolPrice)}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
            <span className="text-slate-600 block">Target Laku Harian</span>
            <strong className="text-base font-black text-slate-900">
              {metrics.dailyUnitsNeeded} {product.unitLabel}/hari
            </strong>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-100 text-xs mb-4">
          <strong className="block text-slate-900 mb-2">
            Pembagian Otomatis Laba Bersih Harian ({formatRp(metrics.dailyActualNetProfit)}/hari):
          </strong>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <span className="text-slate-500 block">40% Tambah Stok</span>
              <strong className="text-slate-900">{formatRp(metrics.envStock40)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">35% Tabungan Aman</span>
              <strong className="text-slate-900">{formatRp(metrics.envSaving35)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">10% Zakat & Sedekah</span>
              <strong className="text-slate-900">{formatRp(metrics.envZakat10)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">15% Pribadi</span>
              <strong className="text-slate-900">{formatRp(metrics.envPersonal15)}</strong>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Dihitung dengan CUANPRO 2027
          </span>
          <span>Dikembangkan oleh @isidompet.in</span>
        </div>
      </div>
    </div>
  );
}