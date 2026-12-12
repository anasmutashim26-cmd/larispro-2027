import React, { useState, useEffect, useRef } from 'react';
import {
  Store,
  Calculator,
  Megaphone,
  MessageCircle,
  Award,
  Video,
  CheckSquare,
  LayoutTemplate,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Plus,
  Trash2,
  Printer,
  Sparkles,
  LogOut,
  Lock,
  AlertTriangle,
  ShieldCheck,
  RefreshCw,
  BookOpen,
  X,
  Send,
  MapPin,
  Phone
} from 'lucide-react';

const VALID_CODES = ['LARIS2027', 'RAMADHAN2027'];
const USERS_KEY = 'larispro_2027_users';
const SESSION_KEY = 'larispro_2027_session';

const LOCATION_OPTIONS = [
  'Pinggir Jalan / Dekat Bengkel & Cuci Motor',
  'Depan Sekolah / Kampus / Area Kantor',
  'Perumahan / Komplek / Gang Ramai',
  'Area Olahraga / Gym / Taman Sore',
  'Lapak Rumahan / Pre-Order WhatsApp'
];

const FEATURES = [
  {
    id: 'margin',
    number: 1,
    title: 'Data Lapak & Kunci Margin',
    shortDesc: 'Hitung HPP, target omzet, dan kunci plafon aman biaya promo maks 40%.',
    icon: Calculator,
    badge: 'Fondasi Anti-Boncos'
  },
  {
    id: 'magnet',
    number: 2,
    title: 'Magnet Lapak & Papan Ramai',
    shortDesc: '4 taktik pancingan keramaian, kalimat papan depan lapak, & riset ChatGPT.',
    icon: Megaphone,
    badge: 'Pancing Pembeli'
  },
  {
    id: 'wa',
    number: 3,
    title: 'Generator 3 Skrip WA Laris',
    shortDesc: 'Skrip jam lapar, japri pelanggan, grup RT/kantor, & variasi AI gratis.',
    icon: MessageCircle,
    badge: 'Closing Harian'
  },
  {
    id: 'stamp',
    number: 4,
    title: 'Simulator Kartu Stempel',
    shortDesc: 'Uji skema Beli X Gratis 1 dengan indikator laba aman agar tidak tekor.',
    icon: Award,
    badge: 'Repeat Order'
  },
  {
    id: 'video',
    number: 5,
    title: 'Ide Video 7 Detik Lokal',
    shortDesc: '4 skenario rekam tanpa tampil wajah, teks di layar, dan caption lokal.',
    icon: Video,
    badge: 'Konten Tanpa Wajah'
  },
  {
    id: 'checklist',
    number: 6,
    title: 'Ceklis Harian & Asisten AI',
    shortDesc: '5 ceklis wajib sebelum buka lapak + Master Prompt ChatGPT & Gemini.',
    icon: CheckSquare,
    badge: 'Disiplin Lapak'
  },
  {
    id: 'banner',
    number: 7,
    title: 'Studio Banner Lapak AI',
    shortDesc: 'Cetak poster/banner elegan siap tempel (PDF) & prompt desain AI gratis.',
    icon: LayoutTemplate,
    badge: 'Visual Profesional'
  }
];

const GLOSSARY_ITEMS = [
  {
    term: 'HPP (Harga Pokok Penjualan)',
    desc: 'Total biaya bahan baku + kemasan yang habis dipakai untuk membuat 1 porsi/produk siap jual.'
  },
  {
    term: 'Laba Kotor per Porsi',
    desc: 'Selisih antara Harga Jual dikurangi HPP. Uang inilah yang dipakai untuk biaya operasional, promo, dan keuntungan bersih.'
  },
  {
    term: 'Plafon Aman Promo (Maks 40%)',
    desc: 'Batas maksimal uang yang boleh dikorbankan untuk bonus, diskon, atau kartu stempel (maksimal 40% dari laba kotor) agar lapak ramai tanpa merugi.'
  },
  {
    term: 'Upsell 5 Detik di Kasir',
    desc: 'Kalimat penawaran singkat saat pembeli sedang membayar agar mereka menambah 1 item pelengkap dengan ringan.'
  },
  {
    term: 'Repeat Order (Kartu Stempel)',
    desc: 'Strategi membuat pembeli yang sudah pernah mampir kembali lagi berkali-kali demi mengejar hadiah pada kunjungan ke-X.'
  }
];

const createDefaultProduct = (id = 'prod-1', name = 'Es Teh Jumbo & Camilan Sore') => ({
  id,
  name,
  sellingPrice: 8000,
  hpp: 3500,
  dailyTargetOmzet: 320000,
  locationType: LOCATION_OPTIONS[0],
  selectedTactic: 0,
  waPhone: '',
  waScenario: 'Cuaca panas terik atau jam pulang kerja',
  stampBuyCount: 6,
  checklist: [false, false, false, false, false],
  banner: {
    shopName: 'LAPAK SEGAR BERKAH',
    headline: 'SEGARNYA BIKIN MELEK, HARGA TETAP HEMAT',
    offerText: 'Beli 2 Lebih Hemat • Gratis Es Batu Extra & Topping Pilihan',
    normalPrice: 10000,
    promoPrice: 8000,
    contactInfo: 'WA: 0812-3456-7890 • Buka 09.00 – 21.00 WIB',
    theme: 'emerald-clean',
    aiStyle: 'Minimalis Putih Bersih & Aksen Hijau Emerald Editorial'
  }
});

const createInitialUserData = () => ({
  products: [createDefaultProduct()],
  activeProductId: 'prod-1'
});

const formatRp = (num) => {
  const clean = Number.isFinite(num) ? Math.round(num) : 0;
  return 'Rp ' + clean.toLocaleString('id-ID');
};

export default function App() {
  const [sessionEmail, setSessionEmail] = useState('');
  const [authTab, setAuthTab] = useState('login');
  const [emailInput, setEmailInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [userData, setUserData] = useState(createInitialUserData);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(null); // null = Beranda (Home)
  const [copiedId, setCopiedId] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [showGlossary, setShowGlossary] = useState(false);

  // Add Product modal/inline state inside feature view
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProductName, setNewProductName] = useState('');

  // Studio Banner tab ('print' | 'ai')
  const [bannerTab, setBannerTab] = useState('print');

  // Swipe handling inside feature pages
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // Load session on mount
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_KEY);
      if (savedSession) {
        const cleanEmail = savedSession.trim().toLowerCase();
        setSessionEmail(cleanEmail);
        loadUserData(cleanEmail);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const loadUserData = (email) => {
    try {
      const raw = localStorage.getItem(`larispro_2027_data_${email}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
          // Ensure backward-compatible fields exist
          const hydrated = parsed.products.map((p, idx) => ({
            ...createDefaultProduct(p.id || `prod-${idx + 1}`, p.name),
            ...p,
            banner: {
              ...createDefaultProduct().banner,
              ...(p.banner || {})
            },
            checklist: Array.isArray(p.checklist) && p.checklist.length === 5
              ? p.checklist
              : [false, false, false, false, false]
          }));
          setUserData({
            products: hydrated,
            activeProductId: parsed.activeProductId || hydrated[0].id
          });
          return;
        }
      }
    } catch (e) {
      console.error(e);
    }
    const fresh = createInitialUserData();
    setUserData(fresh);
    localStorage.setItem(`larispro_2027_data_${email}`, JSON.stringify(fresh));
  };

  // Persist userData whenever it changes
  useEffect(() => {
    if (!sessionEmail) return;
    try {
      localStorage.setItem(`larispro_2027_data_${sessionEmail}`, JSON.stringify(userData));
    } catch (e) {
      console.error(e);
    }
  }, [userData, sessionEmail]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const handleCopy = async (text, id = 'copy', customToast = 'Teks berhasil disalin ke clipboard!') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    showToast(customToast);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const openChatGPTWithPrompt = async (promptText) => {
    await handleCopy(
      promptText,
      'chatgpt',
      'Prompt disalin & membuka ChatGPT Gratis...'
    );
    const encoded = encodeURIComponent(promptText);
    const url = encoded.length < 1800
      ? `https://chatgpt.com/?q=${encoded}`
      : 'https://chatgpt.com/';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openGeminiWithPrompt = async (promptText) => {
    await handleCopy(
      promptText,
      'gemini',
      'Prompt disalin! Tinggal tempel (Ctrl+V) di tab Gemini.'
    );
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const email = emailInput.trim().toLowerCase();
    const code = codeInput.trim().toUpperCase();

    if (!email || !email.includes('@')) {
      setAuthError('Masukkan alamat email yang valid.');
      return;
    }

    let users = {};
    try {
      users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    } catch {
      users = {};
    }

    if (authTab === 'activate') {
      if (!VALID_CODES.includes(code)) {
        setAuthError('Kode aktivasi tidak valid. Gunakan kode resmi LARIS2027 atau RAMADHAN2027.');
        return;
      }
      users[email] = {
        email,
        code,
        activatedAt: new Date().toISOString()
      };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      localStorage.setItem(SESSION_KEY, email);
      setSessionEmail(email);
      loadUserData(email);
      setActiveFeatureIndex(null);
      showToast('Akun aktif! Selamat datang di LARISPRO 2027 Pro Edition.');
    } else {
      // Login tab: allow if already registered OR if user enters valid activation code directly
      if (users[email]) {
        localStorage.setItem(SESSION_KEY, email);
        setSessionEmail(email);
        loadUserData(email);
        setActiveFeatureIndex(null);
      } else if (VALID_CODES.includes(code)) {
        users[email] = {
          email,
          code,
          activatedAt: new Date().toISOString()
        };
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        localStorage.setItem(SESSION_KEY, email);
        setSessionEmail(email);
        loadUserData(email);
        setActiveFeatureIndex(null);
      } else {
        setAuthError('Email belum terdaftar. Pilih tab "Aktivasi Baru" lalu masukkan kode LARIS2027 / RAMADHAN2027.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setSessionEmail('');
    setActiveFeatureIndex(null);
    setEmailInput('');
    setCodeInput('');
  };

  // Active product helpers
  const activeProduct =
    userData.products.find((p) => p.id === userData.activeProductId) ||
    userData.products[0];

  const updateActiveProduct = (patch) => {
    setUserData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === activeProduct.id ? { ...p, ...patch } : p
      )
    }));
  };

  const updateActiveBanner = (bannerPatch) => {
    updateActiveProduct({
      banner: {
        ...activeProduct.banner,
        ...bannerPatch
      }
    });
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const trimmed = newProductName.trim();
    if (!trimmed) return;
    const newId = 'prod-' + Date.now();
    const created = createDefaultProduct(newId, trimmed);
    setUserData((prev) => ({
      products: [...prev.products, created],
      activeProductId: newId
    }));
    setNewProductName('');
    setIsAddingProduct(false);
    showToast(`Produk "${trimmed}" berhasil ditambahkan.`);
  };

  const handleDeleteProduct = (id) => {
    if (userData.products.length <= 1) {
      showToast('Minimal harus ada 1 produk aktif.');
      return;
    }
    setUserData((prev) => {
      const filtered = prev.products.filter((p) => p.id !== id);
      const nextActive =
        prev.activeProductId === id ? filtered[0].id : prev.activeProductId;
      return {
        products: filtered,
        activeProductId: nextActive
      };
    });
    showToast('Produk dihapus.');
  };

  // Core Unit Economics Math
  const sellingPrice = Math.max(0, Number(activeProduct.sellingPrice) || 0);
  const hpp = Math.max(0, Number(activeProduct.hpp) || 0);
  const dailyTargetOmzet = Math.max(0, Number(activeProduct.dailyTargetOmzet) || 0);

  const grossProfitPerUnit = sellingPrice - hpp;
  const marginPercent = sellingPrice > 0 ? Math.round((grossProfitPerUnit / sellingPrice) * 100) : 0;
  const targetUnitsPerDay = sellingPrice > 0 ? Math.ceil(dailyTargetOmzet / sellingPrice) : 0;
  const dailyGrossProfit = grossProfitPerUnit * targetUnitsPerDay;

  // Plafon Aman Biaya Promo = Maks 40% dari Laba Kotor
  const maxPromoPerUnit = grossProfitPerUnit > 0 ? Math.floor(grossProfitPerUnit * 0.4) : 0;
  const maxPromoDaily = dailyGrossProfit > 0 ? Math.floor(dailyGrossProfit * 0.4) : 0;
  const isMarginHealthy = grossProfitPerUnit > 0;

  // Touch swipe handlers for feature navigation
  const handleTouchStart = (e) => {
    if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'range') {
      touchStartX.current = null;
      return;
    }
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || activeFeatureIndex === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && activeFeatureIndex < FEATURES.length - 1) {
        setActiveFeatureIndex(activeFeatureIndex + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (dx > 0 && activeFeatureIndex > 0) {
        setActiveFeatureIndex(activeFeatureIndex - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // =========================================================================
  // AUTH SCREEN (Clean Editorial Style)
  // =========================================================================
  if (!sessionEmail) {
    return (
      <div className="min-h-screen bg-[#F6F8F7] flex flex-col justify-between px-4 py-8">
        <div className="max-w-md w-full mx-auto my-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F6E4A] text-xs font-semibold tracking-wide mb-3">
              <Store className="w-3.5 h-3.5" />
              <span>EDISI RESMI • @isidompet.in</span>
            </div>
            <h1 className="font-heading text-3xl font-extrabold text-[#0F172A] tracking-tight">
              LARISPRO 2027
            </h1>
            <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
              Aplikasi Praktis Pancing Keramaian Lapak, Kunci Margin Promo, &amp; Repeat Order UMKM
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6 sm:p-7">
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F1F5F9] rounded-xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setAuthError('');
                }}
                className={`py-2 text-sm font-semibold rounded-lg transition ${
                  authTab === 'login'
                    ? 'bg-white text-[#0F6E4A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Masuk Akun
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('activate');
                  setAuthError('');
                }}
                className={`py-2 text-sm font-semibold rounded-lg transition ${
                  authTab === 'activate'
                    ? 'bg-white text-[#0F6E4A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Aktivasi Baru
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Alamat Email Anda
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="contoh: lapakberkah@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm focus:outline-none focus:border-[#0F6E4A] focus:ring-2 focus:ring-[#0F6E4A]/15"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  {authTab === 'activate'
                    ? 'Kode Aktivasi (Wajib)'
                    : 'Kode Aktivasi (Jika Belum Pernah Masuk)'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required={authTab === 'activate'}
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                    placeholder="Masukkan kode akses"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm font-medium uppercase tracking-wider focus:outline-none focus:border-[#0F6E4A] focus:ring-2 focus:ring-[#0F6E4A]/15"
                  />
                </div>
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white font-heading font-bold text-sm transition shadow-sm"
              >
                {authTab === 'activate' ? 'Aktifkan & Buka LARISPRO 2027' : 'Masuk ke Ruang Kerja'}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#F1F5F9] text-center text-xs text-[#64748B]">
              Data produk, perhitungan margin, dan ceklis tersimpan otomatis di perangkat Anda berdasarkan email.
            </div>
          </div>
        </div>

        <footer className="text-center text-xs text-[#64748B] mt-8">
          LARISPRO 2027 Pro Edition • Dikembangkan oleh{' '}
          <span className="font-semibold text-[#0F6E4A]">@isidompet.in</span>
        </footer>
      </div>
    );
  }

  // =========================================================================
  // DYNAMIC CONTENT GENERATORS FOR FEATURES 2 - 7
  // =========================================================================
  const tacticsList = [
    {
      title: '1. Taktik "Pancingan Beli 2 Lebih Hemat"',
      desc: `Tawarkan harga normal ${formatRp(sellingPrice)} untuk 1 porsi, atau potong maksimal ${formatRp(maxPromoPerUnit)} pada pembelian ke-2. Pembeli merasa untung, margin Anda tetap aman di atas 60%.`,
      budgetNote: `Biaya promo terpakai: maks ${formatRp(maxPromoPerUnit)} / transaksi`
    },
    {
      title: '2. Taktik "Bonus Pelengkap Biaya Rendah"',
      desc: `Berikan tambahan pelengkap (extra es batu/topping/sambal/kemasan khusus) senilai maksimal ${formatRp(maxPromoPerUnit)} bagi pembeli pertama sebelum jam ramai.`,
      budgetNote: `Modal bonus dikunci maksimal ${formatRp(maxPromoPerUnit)}`
    },
    {
      title: '3. Taktik "Keramaian Visual 15 Menit Pertama"',
      desc: `Siapkan kemasan siap ambil berjejer rapi di depan etalase dan layani 3–5 pembeli awal (tetangga/kenalan) dengan diskon khusus ${formatRp(maxPromoPerUnit)} agar lapak terlihat hidup dan mengundang orang lewat berhenti.`,
      budgetNote: `Alokasi pancingan awal: ${formatRp(maxPromoPerUnit * 5)} untuk 5 pembeli`
    },
    {
      title: '4. Taktik "Simbiosis Titik Ramai Sekitar"',
      desc: `Sasar pelanggan yang sedang menunggu di area ${activeProduct.locationType.toLowerCase()} dengan pesan antar cepat tanpa minimum order untuk jarak dekat.`,
      budgetNote: `Tanpa potong harga — fokus kecepatan & kemudahan`
    }
  ];

  const signboardSentences = [
    `"${activeProduct.name.toUpperCase()} — CUMA ${formatRp(sellingPrice)}! SEGAR & BIKIN NAGIH, MAMPIR DULU!"`,
    `"LAGI LEWAT? COBAIN ${activeProduct.name.toUpperCase()} HARI INI — BELI 2 HEMAT ${formatRp(maxPromoPerUnit)}!"`,
    `"STOK FRESH BARU JADI! ${activeProduct.name.toUpperCase()} HANYA ${formatRp(sellingPrice)} • BISA PESAN ANTAR SEKITAR SINI"`
  ];

  const upsellScript = `"Kak, mumpung sekalian dibungkus, mau tambah 1 porsi ${activeProduct.name} lagi sekalian buat orang rumah? Khusus nambah sekarang saya potong ${formatRp(maxPromoPerUnit)}, jadi lebih hemat."`;

  const magnetChatGPTPrompt = `Kamu adalah konsultan UMKM lapangan yang bicara dengan bahasa sehari-hari, praktis, dan anti-boncos.
Saya menjual produk: "${activeProduct.name}"
Harga jual: ${formatRp(sellingPrice)} per porsi
HPP (modal bahan & kemasan): ${formatRp(hpp)} per porsi
Laba kotor per porsi: ${formatRp(grossProfitPerUnit)}
Batas MAKSIMAL biaya promo/bonus yang boleh saya keluarkan (40% laba kotor): ${formatRp(maxPromoPerUnit)} per transaksi (wajib TIDAK boleh lebih dari angka ini agar saya tidak rugi).
Lokasi jualan: ${activeProduct.locationType}

Tolong buatkan:
1. 5 ide kalimat papan tulis / spanduk kecil depan lapak yang singkat (maksimal 8 kata per kalimat), mencolok dibaca pengendara motor dalam 2 detik, dan bikin penasaran.
2. 3 taktik pancingan keramaian lapangan yang realistis dengan modal promo maksimal ${formatRp(maxPromoPerUnit)} per pembeli.`;

  const waScripts = [
    {
      id: 'wa-lapar',
      label: '1. Status WA Jam Lapar / Haus (10.30 & 15.30)',
      text: `Baru matang & siap bungkus hari ini!\n\n${activeProduct.name} — cuma ${formatRp(sellingPrice)} aja.\nCocok banget buat nemenin jam istirahat atau ngemil sore ini.\n\nStok terbatas biar selalu fresh. Yang mau disisihin duluan atau diantar area dekat sini, langsung balas status ini ya!`
    },
    {
      id: 'wa-japri',
      label: '2. Japri Halus Pelanggan Lama (Anti-Spam)',
      text: `Assalamu'alaikum / Halo Kak, apa kabar? Semoga sehat & lancar terus aktivitasnya ya.\n\nSekadar ngabarin, hari ini lapak buka dan stok ${activeProduct.name} baru aja ready. Khusus pelanggan langganan hari ini ada potongan hemat ${formatRp(maxPromoPerUnit)} kalau mau pesan buat keluarga/kantor.\n\nKalau pas lagi pengen, kabari aja ya Kak. Terima kasih banyak!`
    },
    {
      id: 'wa-grup',
      label: '3. Penawaran Sopan Grup RT / Komplek / Kantor',
      text: `Permisi Bapak/Ibu & rekan-rekan, izin info produk usaha kecil kami hari ini.\n\nReady ${activeProduct.name} (${formatRp(sellingPrice)}/porsi), dibuat fresh hari ini dengan bahan pilihan.\n\nYang mau titip sekalian diantar ke rumah/ruangan tanpa ribet keluar, silakan ketik jumlah pesanannya di WA pribadi saya ya. Terima kasih banyak!`
    }
  ];

  const waChatGPTPrompt = `Kamu adalah copywriter WhatsApp khusus UMKM lokal yang bahasanya sopan, akrab, natural seperti teman sendiri, dan tidak terkesan memaksa/spam.
Produk saya: "${activeProduct.name}"
Harga jual: ${formatRp(sellingPrice)}
Promo maksimal yang aman bagi laba saya: potongan/bonus senilai ${formatRp(maxPromoPerUnit)}
Lokasi target pembeli: ${activeProduct.locationType}
Situasi saat ini: ${activeProduct.waScenario}

Buatkan 3 variasi pesan WhatsApp siap kirim untuk situasi tersebut:
1. Teks Status WhatsApp (pendek, memancing orang balas status)
2. Teks Japri ke pembeli yang pernah beli sebelumnya (hangat & personal)
3. Teks penawaran untuk grup WA komplek/RT/kantor (sopan & jelas cara pesannya)`;

  // Stamp Card Simulator Math
  const stampX = Math.max(3, Math.min(15, Number(activeProduct.stampBuyCount) || 6));
  const stampTotalRevenue = sellingPrice * stampX;
  const stampTotalHpp = hpp * (stampX + 1); // X paid + 1 free
  const stampNetProfit = stampTotalRevenue - stampTotalHpp;
  const normalProfitForX = grossProfitPerUnit * stampX;
  const stampPromoRatio =
    normalProfitForX > 0 ? Math.round((hpp / normalProfitForX) * 100) : 100;
  const isStampSafe = isMarginHealthy && stampPromoRatio <= 40 && stampNetProfit > 0;

  const stampRulesText = `KARTU PELANGGAN SETIA — ${activeProduct.name.toUpperCase()}\nBeli ${stampX}x (${formatRp(sellingPrice)}/porsi), GRATIS 1 Porsi di kunjungan ke-${stampX + 1}!\nSyarat: 1 stempel per transaksi • Berlaku untuk pembelian langsung di lapak maupun pesan via WA.`;

  // Video 7 Detik Scenarios
  const videoScenarios = [
    {
      title: '1. POV Tangan Meracik & Menuang (Close-Up Segar)',
      shot: 'Detik 0–3: Rekam tangan menuang/membungkus produk dari jarak dekat. Detik 4–7: Tunjukkan hasil akhir siap santap dengan pencahayaan terang.',
      onScreenText: `"Jam segini paling pas sama yang fresh... cuma ${formatRp(sellingPrice)}!"`,
      caption: `Bikinnya fresh tiap hari, harganya tetap ramah di kantong (${formatRp(sellingPrice)}). Yang di sekitar ${activeProduct.locationType.split('/')[0].trim()}, mampir yuk! #umkm #jajananlokal #kulinerharian`
    },
    {
      title: '2. Bukti Porsi & Kualitas Bahan Tanpa Basa-Basi',
      shot: 'Detik 0–4: Tangan menunjukkan isian/ukuran porsi sebenarnya dibanding benda sekitar. Detik 5–7: Kemas rapi ke dalam kantong/cup.',
      onScreenText: `"Modal ${formatRp(sellingPrice)} dapat porsi sepenuh ini?"`,
      caption: `Nggak pelit bahan biar pelanggan puas dan balik lagi. Stok hari ini sudah siap, bisa pesan lewat WA di bio ya! #usahakecil #jualanlaris`
    },
    {
      title: '3. Patokan Lokasi & Suasana Lapak (Tanpa Wajah)',
      shot: 'Detik 0–3: Rekam plang/patokan jalan menuju lapak dari sudut pandang pengendara. Detik 4–7: Arahkan kamera ke meja lapak & produk yang tertata rapi.',
      onScreenText: `"Patokan: ${activeProduct.locationType.split('/')[0].trim()} — buka hari ini!"`,
      caption: `Biar nggak bingung nyarinya, patokannya persis di area ${activeProduct.locationType}. Ditunggu mampirnya hari ini! #infokuliner #lapakumkm`
    },
    {
      title: '4. Pesanan Siap Bungkus & Bukti Repeat Order',
      shot: 'Detik 0–4: Rekam deretan pesanan yang sudah dikemas rapi siap diambil. Detik 5–7: Tangan menempelkan stiker/kartu stempel terima kasih.',
      onScreenText: `"Terima kasih pesanan hari ini! Beli ${stampX} gratis 1 masih berlaku."`,
      caption: `Alhamdulillah pesanan hari ini meluncur. Jangan lupa minta kartu stempelnya tiap belanja ${activeProduct.name} ya! #repeatorder #umkmindonesia`
    }
  ];

  // Daily 5 Checklists
  const dailyChecklistLabels = [
    `Papan nama / harga "${activeProduct.name} — ${formatRp(sellingPrice)}" sudah terpasang jelas terbaca dari jalan.`,
    'Area depan lapak bersih, terang, dan tidak terhalang barang yang menutupi pandangan pembeli.',
    'Uang kembalian pecahan kecil (Rp 1.000, Rp 2.000, Rp 5.000, Rp 10.000) sudah siap di laci.',
    'Minimal 1 foto/video singkat 7 detik sudah diunggah ke Status WhatsApp sebelum jam ramai.',
    `Bahan baku & kemasan siap pakai untuk mengejar target ${targetUnitsPerDay} porsi hari ini.`
  ];

  const masterAssistantPrompt = `Bertindaklah sebagai mentor bisnis UMKM lapangan yang praktis, jujur, dan fokus pada arus kas harian (tanpa teori rumit).
Berikut data lapak saya hari ini:
- Produk: ${activeProduct.name}
- Harga Jual: ${formatRp(sellingPrice)} | HPP: ${formatRp(hpp)} | Laba Kotor: ${formatRp(grossProfitPerUnit)} (${marginPercent}%)
- Target Omzet Harian: ${formatRp(dailyTargetOmzet)} (${targetUnitsPerDay} porsi/hari)
- Plafon Aman Biaya Promo (Maks 40% laba kotor): ${formatRp(maxPromoPerUnit)}/porsi atau ${formatRp(maxPromoDaily)}/hari
- Tipe Lokasi: ${activeProduct.locationType}

Bantu saya menyusun rencana aksi 1 hari penuh (pagi, siang, sore) agar target ${targetUnitsPerDay} porsi tembus tanpa mengorbankan margin keuntungan saya.`;

  // Banner Studio Prompt
  const b = activeProduct.banner;
  const bannerAIPrompt = `Buatkan desain poster/banner promosi vertikal (rasio 3:4 atau A4) dengan gaya desain EDITORIAL MINIMALIS, BERSIH, ELEGAN, dan PROFESIONAL (seperti desain majalah/portal modern yang rapi, tidak ramai, dan sangat mudah dibaca dari jarak jauh).

Aturan Visual Wajib:
- Gaya & Warna: ${b.aiStyle}. Gunakan tata letak yang lega (banyak ruang putih/bersih), tipografi sans-serif modern yang tegas, dan garis pembatas tipis yang mewah.
- Fokus Utama: Tampilkan ilustrasi/foto produk "${activeProduct.name}" yang menggugah selera dan bersih di bagian tengah (tanpa wajah manusia).
- Teks di dalam Banner (tulis dengan ejaan Indonesia yang akurat & jelas):
  1. Label atas kecil: "${b.shopName.toUpperCase()}"
  2. Judul Utama Besar: "${b.headline.toUpperCase()}"
  3. Sub-penawaran: "${b.offerText}"
  4. Harga Normal (dicoret halus): "${formatRp(b.normalPrice)}" dan Harga Promo Besar Mencolok: "${formatRp(b.promoPrice)}"
  5. Bagian bawah (footer banner): "${b.contactInfo}"
- Hindari: Jangan gunakan efek stiker murahan, jangan ada warna tabrakan yang norak, dan jangan ada elemen visual berlebihan yang menutupi keterbacaan harga.`;

  // =========================================================================
  // RENDER FEATURE DETAIL PAGES (1 - 7)
  // =========================================================================
  const currentFeature =
    activeFeatureIndex !== null ? FEATURES[activeFeatureIndex] : null;

  const renderFeatureBody = () => {
    if (!currentFeature) return null;

    switch (currentFeature.id) {
      // ---------------------------------------------------------------------
      // FEATURE 1: DATA LAPAK & KUNCI MARGIN UMPAN
      // ---------------------------------------------------------------------
      case 'margin':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Nama Produk Aktif
                  </label>
                  <input
                    type="text"
                    value={activeProduct.name}
                    onChange={(e) => updateActiveProduct({ name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Tipe Lokasi Lapak
                  </label>
                  <select
                    value={activeProduct.locationType}
                    onChange={(e) => updateActiveProduct({ locationType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#0F172A] bg-white focus:outline-none focus:border-[#0F6E4A]"
                  >
                    {LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Harga Jual / Porsi (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={activeProduct.sellingPrice}
                    onChange={(e) =>
                      updateActiveProduct({ sellingPrice: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-bold tabular-nums text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    HPP / Modal Bahan (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={activeProduct.hpp}
                    onChange={(e) => updateActiveProduct({ hpp: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-bold tabular-nums text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Target Omzet Harian (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="10000"
                    value={activeProduct.dailyTargetOmzet}
                    onChange={(e) =>
                      updateActiveProduct({ dailyTargetOmzet: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-bold tabular-nums text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
              </div>
            </div>

            {!isMarginHealthy ? (
              <div className="p-5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-bold text-sm text-red-800">
                    Peringatan Boncos: Harga Jual Lebih Kecil atau Sama dengan HPP
                  </h3>
                  <p className="text-xs text-red-700 mt-1 leading-relaxed">
                    Naikkan harga jual atau tekan biaya bahan/kemasan (HPP) terlebih dahulu agar Anda punya ruang laba kotor untuk biaya promo.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Laba Kotor per Porsi
                  </span>
                  <div className="font-heading text-2xl font-extrabold text-[#0F172A] tabular-nums mt-1">
                    {formatRp(grossProfitPerUnit)}{' '}
                    <span className="text-sm font-semibold text-[#0F6E4A]">
                      ({marginPercent}%)
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-2">
                    Target jual harian: <strong className="text-[#0F172A]">{targetUnitsPerDay} porsi</strong> (Potensi laba kotor {formatRp(dailyGrossProfit)}/hari).
                  </p>
                </div>

                <div className="bg-[#FFFBEB] rounded-2xl border border-[#FDE68A] shadow-sm p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                    Plafon Aman Biaya Promo (Maks 40%)
                  </span>
                  <div className="font-heading text-2xl font-extrabold text-[#B45309] tabular-nums mt-1">
                    {formatRp(maxPromoPerUnit)}{' '}
                    <span className="text-xs font-semibold text-[#92400E]">/ porsi</span>
                  </div>
                  <p className="text-xs text-[#92400E] mt-2 leading-relaxed">
                    Anggaran pancingan harian: <strong>{formatRp(maxPromoDaily)}/hari</strong>. Angka ini otomatis mengunci seluruh skrip promo &amp; kartu stempel Anda agar tetap untung.
                  </p>
                </div>
              </div>
            )}
          </div>
        );

      // ---------------------------------------------------------------------
      // FEATURE 2: MAGNET LAPAK & PAPAN RAMAI (+ CHATGPT GRATIS)
      // ---------------------------------------------------------------------
      case 'magnet':
        return (
          <div className="space-y-6">
            {/* 4 Taktik Pancingan Keramaian */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  Pilih 1 dari 4 Taktik Pancingan Keramaian
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] tabular-nums">
                  Plafon: {formatRp(maxPromoPerUnit)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tacticsList.map((item, idx) => {
                  const selected = activeProduct.selectedTactic === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => updateActiveProduct({ selectedTactic: idx })}
                      className={`text-left p-4 rounded-xl border transition ${
                        selected
                          ? 'bg-[#ECFDF5] border-[#0F6E4A] ring-1 ring-[#0F6E4A]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="font-heading font-bold text-sm text-[#0F172A]">
                        {item.title}
                      </div>
                      <p className="text-xs text-[#334155] mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="mt-2.5 inline-block text-[11px] font-semibold text-[#0F6E4A] bg-white px-2.5 py-0.5 rounded-md border border-[#A7F3D0]">
                        {item.budgetNote}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Kalimat Papan Depan Lapak */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-3">
              <h3 className="font-heading font-bold text-base text-[#0F172A]">
                3 Kalimat Papan Depan Lapak (Siap Tulis / Cetak)
              </h3>
              <p className="text-xs text-[#64748B]">
                Gunakan kalimat singkat kontras tinggi agar pengendara motor sempat membaca dalam 2 detik.
              </p>
              <div className="space-y-2.5 pt-1">
                {signboardSentences.map((line, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#F8FAFC] border-l-4 border-[#0F6E4A] border border-[#E2E8F0] flex items-center justify-between gap-3"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#0F172A] leading-relaxed">
                      {line}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(line, `sign-${i}`)}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#0F6E4A] transition"
                    >
                      {copiedId === `sign-${i}` ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Salin
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Skrip Upsell 5 Detik di Kasir */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6">
              <h3 className="font-heading font-bold text-base text-[#0F172A] mb-2">
                Skrip Upsell 5 Detik di Kasir
              </h3>
              <div className="p-4 rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0] text-sm text-[#0F172A] leading-relaxed">
                {upsellScript}
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy(upsellScript, 'upsell')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-semibold transition"
                >
                  {copiedId === 'upsell' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>Salin Skrip Kasir</span>
                </button>
              </div>
            </div>

            {/* Integrasi Riset ChatGPT Gratis */}
            <div className="bg-white rounded-2xl border border-[#0F6E4A]/30 shadow-sm p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F6E4A] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base text-[#0F172A]">
                    Riset Ide Pancingan Lain via ChatGPT Gratis
                  </h3>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Butuh lebih banyak referensi kalimat papan lapak atau ide promo baru sesuai lokasi Anda? Klik tombol di bawah—data produk dan batas plafon <strong>{formatRp(maxPromoPerUnit)}</strong> otomatis dikirim ke ChatGPT Gratis.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => openChatGPTWithPrompt(magnetChatGPTPrompt)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold transition shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Riset di ChatGPT Gratis</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(magnetChatGPTPrompt, 'magnet-prompt')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#334155]"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Prompt Saja</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      // ---------------------------------------------------------------------
      // FEATURE 3: GENERATOR 3 SKRIP WA LARIS (+ CHATGPT GRATIS)
      // ---------------------------------------------------------------------
      case 'wa':
        return (
          <div className="space-y-6">
            {/* Optional Direct WA Number */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                Nomor WA Tujuan Japri (Opsional — contoh: 6281234567890)
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={activeProduct.waPhone}
                    onChange={(e) =>
                      updateActiveProduct({ waPhone: e.target.value.replace(/[^0-9]/g, '') })
                    }
                    placeholder="Kosongkan jika ingin memilih kontak manual di WhatsApp"
                    className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm tabular-nums focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
              </div>
            </div>

            {/* 3 Ready Scripts */}
            <div className="space-y-4">
              {waScripts.map((script) => {
                const waUrl = activeProduct.waPhone
                  ? `https://wa.me/${activeProduct.waPhone}?text=${encodeURIComponent(script.text)}`
                  : `https://wa.me/?text=${encodeURIComponent(script.text)}`;
                return (
                  <div
                    key={script.id}
                    className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6"
                  >
                    <h3 className="font-heading font-bold text-sm sm:text-base text-[#0F172A] mb-3">
                      {script.label}
                    </h3>
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#334155] bg-[#F8FAFC] p-4 rounded-xl border-l-4 border-[#0F6E4A] border border-[#E2E8F0] leading-relaxed">
                      {script.text}
                    </pre>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(script.text, script.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#0F172A] transition"
                      >
                        {copiedId === script.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0F6E4A]" /> Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#0F6E4A]" /> Salin Teks
                          </>
                        )}
                      </button>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold transition shadow-sm"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Kirim via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Integrasi Variasi Skrip WA di ChatGPT Gratis */}
            <div className="bg-white rounded-2xl border border-[#0F6E4A]/30 shadow-sm p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F6E4A] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base text-[#0F172A]">
                    Gali Variasi Skrip WA Lain di ChatGPT Gratis
                  </h3>
                  <p className="text-xs text-[#475569] mt-1">
                    Pilih kondisi lapangan saat ini, lalu klik tombol untuk mendapatkan 3 gaya bahasa baru dari ChatGPT Gratis.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Pilih Situasi / Kondisi Hari Ini
                </label>
                <select
                  value={activeProduct.waScenario}
                  onChange={(e) => updateActiveProduct({ waScenario: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#0F6E4A]"
                >
                  <option value="Cuaca panas terik atau jam pulang kerja">
                    Cuaca panas terik / jam pulang kerja
                  </option>
                  <option value="Cuaca hujan / mendung cocok untuk ngemil di rumah">
                    Cuaca hujan / mendung (cocok ngemil di rumah)
                  </option>
                  <option value="Tanggal tua (menekankan porsi hemat & mengenyangkan)">
                    Tanggal tua (menekankan hemat &amp; mengenyangkan)
                  </option>
                  <option value="Jumat Berkah / akhir pekan kumpul keluarga">
                    Jumat Berkah / akhir pekan kumpul keluarga
                  </option>
                  <option value="Menyapa pelanggan lama yang sudah 2 minggu tidak order">
                    Menyapa pelanggan lama yang sudah 2 minggu tidak order
                  </option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => openChatGPTWithPrompt(waChatGPTPrompt)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold transition shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Buat Variasi di ChatGPT Gratis</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(waChatGPTPrompt, 'wa-prompt')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#334155]"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Prompt Saja</span>
                </button>
              </div>
            </div>
          </div>
        );

      // ---------------------------------------------------------------------
      // FEATURE 4: SIMULATOR KARTU STEMPEL REPEAT ORDER
      // ---------------------------------------------------------------------
      case 'stamp':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Atur Skema: Beli {stampX} Gratis 1
                </span>
                <span className="font-heading text-lg font-extrabold text-[#0F6E4A] tabular-nums">
                  {stampX}x Beli + 1 Gratis
                </span>
              </div>

              <input
                type="range"
                min="3"
                max="15"
                value={stampX}
                onChange={(e) =>
                  updateActiveProduct({ stampBuyCount: Number(e.target.value) })
                }
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-[#64748B] tabular-nums">
                <span>Beli 3 Gratis 1 (Cepat)</span>
                <span>Beli 8 Gratis 1 (Sedang)</span>
                <span>Beli 15 Gratis 1 (Aman)</span>
              </div>

              {/* Indicator Banner */}
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isStampSafe
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                }`}
              >
                {isStampSafe ? (
                  <ShieldCheck className="w-5 h-5 text-[#0F6E4A] shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                )}
                <div className="text-xs leading-relaxed">
                  <div className="font-heading font-bold text-sm">
                    {isStampSafe
                      ? `STATUS AMAN & ANTI-BONCOS (Beban Hadiah ${stampPromoRatio}% dari Laba Kotor)`
                      : `WASPADA MARGIN TIPIS (Beban Hadiah ${stampPromoRatio}% — Melebihi Batas 40%)`}
                  </div>
                  <p className="mt-1">
                    {isStampSafe
                      ? `Dari ${stampX} transaksi berbayar (${formatRp(stampTotalRevenue)}), setelah dipotong modal ${stampX + 1} porsi (${formatRp(stampTotalHpp)}), Anda tetap mengantongi laba bersih ${formatRp(stampNetProfit)}.`
                      : `Geser slider ke kanan (perbanyak syarat jumlah pembelian) agar beban HPP 1 porsi gratis (${formatRp(hpp)}) berada di bawah 40% laba kotor.`}
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Loyalty Card Preview */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  Pratinjau Kartu Stempel Pelanggan
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopy(stampRulesText, 'stamp-rules')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ECFDF5] text-[#0F6E4A] text-xs font-semibold hover:bg-[#D1FAE5] transition"
                >
                  {copiedId === 'stamp-rules' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Salin Teks Kartu</span>
                </button>
              </div>

              <div className="p-5 rounded-2xl border-2 border-dashed border-[#0F6E4A]/40 bg-[#F6F8F7]">
                <div className="text-center mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#0F6E4A]">
                    KARTU PELANGGAN SETIA
                  </span>
                  <h4 className="font-heading font-extrabold text-lg text-[#0F172A] mt-0.5">
                    {activeProduct.name}
                  </h4>
                  <p className="text-xs text-[#475569]">
                    Kumpulkan {stampX} stempel pembelian, GRATIS 1 porsi berikutnya!
                  </p>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 max-w-md mx-auto">
                  {Array.from({ length: stampX }).map((_, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-xl bg-white border border-[#CBD5E1] flex flex-col items-center justify-center text-xs font-bold text-[#64748B]"
                    >
                      <span>#{idx + 1}</span>
                    </div>
                  ))}
                  <div className="aspect-square rounded-xl bg-[#0F6E4A] text-white flex flex-col items-center justify-center text-[11px] font-extrabold tracking-wide shadow-sm">
                    <span>GRATIS</span>
                    <span>1 PORSI</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      // ---------------------------------------------------------------------
      // FEATURE 5: IDE VIDEO 7 DETIK LOKAL (100% FACELESS)
      // ---------------------------------------------------------------------
      case 'video':
        return (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] leading-relaxed">
              <strong>Aturan Konten 7 Detik:</strong> Tidak perlu tampil wajah dan tidak perlu bicara panjang. Cukup rekam aktivitas tangan atau suasana lapak selama 7 detik, tempel teks layar, lalu unggah ke Status WA, Reels, dan TikTok.
            </div>

            {videoScenarios.map((vid, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-3"
              >
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  {vid.title}
                </h3>
                <div className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  <p>
                    <strong className="text-[#0F172A]">Cara Rekam:</strong> {vid.shot}
                  </p>
                  <p>
                    <strong className="text-[#0F6E4A]">Teks di Layar:</strong>{' '}
                    <span className="font-semibold text-[#0F172A]">{vid.onScreenText}</span>
                  </p>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                      Caption Lokal Siap Pakai:
                    </span>
                    <p className="text-xs text-[#334155] leading-relaxed">{vid.caption}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `Teks Layar: ${vid.onScreenText}\n\nCaption:\n${vid.caption}`,
                      `vid-${idx}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#0F6E4A] transition"
                >
                  {copiedId === `vid-${idx}` ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Teks &amp; Caption Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin Teks &amp; Caption
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        );

      // ---------------------------------------------------------------------
      // FEATURE 6: CEKLIS HARIAN & ASISTEN AI GRATIS
      // ---------------------------------------------------------------------
      case 'checklist':
        const completedCount = activeProduct.checklist.filter(Boolean).length;
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-heading font-bold text-base text-[#0F172A]">
                    5 Ceklis Wajib Sebelum Buka Lapak ({completedCount}/5)
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Centang satu per satu sebelum mulai melayani pembeli hari ini.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateActiveProduct({ checklist: [false, false, false, false, false] });
                    showToast('Ceklis harian telah dikosongkan.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#475569]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Hari Ini</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {dailyChecklistLabels.map((label, idx) => {
                  const checked = Boolean(activeProduct.checklist[idx]);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        const next = [...activeProduct.checklist];
                        next[idx] = !next[idx];
                        updateActiveProduct({ checklist: next });
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition ${
                        checked
                          ? 'bg-[#ECFDF5]/70 border-[#A7F3D0]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                          checked
                            ? 'bg-[#0F6E4A] border-[#0F6E4A] text-white'
                            : 'bg-white border-[#CBD5E1]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span
                        className={`text-xs sm:text-sm leading-relaxed ${
                          checked ? 'line-through text-[#64748B]' : 'text-[#0F172A] font-medium'
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1-Click Master Prompt to ChatGPT & Gemini Gratis */}
            <div className="bg-white rounded-2xl border border-[#0F6E4A]/30 shadow-sm p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  Konsultasi Strategi Harian ke AI Gratis (1-Klik)
                </h3>
                <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                  Seluruh angka HPP, margin, target omzet, dan plafon promo 40% milik <strong>{activeProduct.name}</strong> otomatis dirangkum menjadi Master Prompt siap pakai.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => openChatGPTWithPrompt(masterAssistantPrompt)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs sm:text-sm font-bold transition shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Tanya ChatGPT Gratis</span>
                </button>
                <button
                  type="button"
                  onClick={() => openGeminiWithPrompt(masterAssistantPrompt)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border-2 border-[#0F6E4A] text-[#0F6E4A] hover:bg-[#ECFDF5] text-xs sm:text-sm font-bold transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Tanya Gemini Gratis</span>
                </button>
              </div>
            </div>
          </div>
        );

      // ---------------------------------------------------------------------
      // FEATURE 7: STUDIO BANNER LAPAK AI (CETAK PDF + DESAIN AI GRATIS)
      // ---------------------------------------------------------------------
      case 'banner':
        return (
          <div className="space-y-6">
            {/* Sub-tabs */}
            <div className="grid grid-cols-2 gap-2 p-1.5 bg-white rounded-2xl border border-[#E2E8F0] shadow-sm">
              <button
                type="button"
                onClick={() => setBannerTab('print')}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-heading font-bold transition ${
                  bannerTab === 'print'
                    ? 'bg-[#0F6E4A] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Cetak Banner Instan (PDF)
              </button>
              <button
                type="button"
                onClick={() => setBannerTab('ai')}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-heading font-bold transition ${
                  bannerTab === 'ai'
                    ? 'bg-[#0F6E4A] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Desain Visual via AI Gratis
              </button>
            </div>

            {/* Banner Input Editor (Shared by both tabs) */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
              <h3 className="font-heading font-bold text-base text-[#0F172A]">
                Isi Teks Banner Lapak (Simple &amp; Elegan)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Nama Lapak / Brand
                  </label>
                  <input
                    type="text"
                    value={b.shopName}
                    onChange={(e) => updateActiveBanner({ shopName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Kontak WA &amp; Jam Buka
                  </label>
                  <input
                    type="text"
                    value={b.contactInfo}
                    onChange={(e) => updateActiveBanner({ contactInfo: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                  Headline Utama (Maksimal 6–8 Kata)
                </label>
                <input
                  type="text"
                  value={b.headline}
                  onChange={(e) => updateActiveBanner({ headline: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                  Penawaran / Subjudul Singkat
                </label>
                <input
                  type="text"
                  value={b.offerText}
                  onChange={(e) => updateActiveBanner({ offerText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Harga Normal / Coret (Rp)
                  </label>
                  <input
                    type="number"
                    step="500"
                    value={b.normalPrice}
                    onChange={(e) =>
                      updateActiveBanner({ normalPrice: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Harga Promo / Jual (Rp)
                  </label>
                  <input
                    type="number"
                    step="500"
                    value={b.promoPrice}
                    onChange={(e) =>
                      updateActiveBanner({ promoPrice: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-bold tabular-nums"
                  />
                </div>
              </div>
            </div>

            {bannerTab === 'print' ? (
              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#0F172A]">
                      Pilih Tema Warna Elegan
                    </h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {[
                        { id: 'emerald-clean', label: 'Putih Editorial & Hijau' },
                        { id: 'emerald-solid', label: 'Hijau Tua Berwibawa' },
                        { id: 'ivory-gold', label: 'Putih Gading & Emas' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => updateActiveBanner({ theme: t.id })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                            b.theme === t.id
                              ? 'bg-[#0F6E4A] text-white border-[#0F6E4A]'
                              : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs sm:text-sm font-bold transition shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Cetak / Simpan PDF (A4)</span>
                  </button>
                </div>

                {/* Live Poster Preview */}
                <BannerPreviewCard product={activeProduct} />
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#0F6E4A]/30 shadow-sm p-5 sm:p-6 space-y-4">
                <div>
                  <h4 className="font-heading font-bold text-base text-[#0F172A]">
                    Buat Gambar Banner Profesional via ChatGPT / Gemini AI Gratis
                  </h4>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Instruksi visual otomatis dirancang bergaya <strong>Simple, Elegan, &amp; Profesional</strong> (tipografi bersih, kontras tinggi, fokus pada produk tanpa ilustrasi norak).
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Nuansa Desain Visual AI
                  </label>
                  <select
                    value={b.aiStyle}
                    onChange={(e) => updateActiveBanner({ aiStyle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white"
                  >
                    <option value="Minimalis Putih Bersih & Aksen Hijau Emerald Editorial">
                      Minimalis Putih Bersih &amp; Aksen Hijau Emerald Editorial
                    </option>
                    <option value="Elegan Hangat Putih Gading (Ivory) & Aksen Emas Halus">
                      Elegan Hangat Putih Gading (Ivory) &amp; Aksen Emas Halus
                    </option>
                    <option value="Modern Gelap Hijau Tua (Deep Forest Green) & Tipografi Putih Kontras">
                      Modern Hijau Tua Berwibawa &amp; Tipografi Putih Kontras
                    </option>
                  </select>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openChatGPTWithPrompt(bannerAIPrompt)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs sm:text-sm font-bold transition shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Generate Banner di ChatGPT AI</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        bannerAIPrompt,
                        'banner-prompt',
                        'Prompt desain banner disalin! Siap ditempel di Gemini atau Canva AI.'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs sm:text-sm font-semibold text-[#0F172A]"
                  >
                    <Copy className="w-4 h-4 text-[#0F6E4A]" />
                    <span>Salin Prompt Desain AI</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // =========================================================================
  // MAIN APPLICATION SHELL (NO-PRINT) + DEDICATED PRINT SHEET
  // =========================================================================
  return (
    <>
      <div className="no-print min-h-screen bg-[#F6F8F7] flex flex-col justify-between">
        {/* Toast Notification */}
        {toastMsg && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-semibold shadow-lg flex items-center gap-2 border border-slate-700">
            <Check className="w-4 h-4 text-[#34D399]" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Kamus Lapangan Modal */}
        {showGlossary && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xl max-w-lg w-full p-6 max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0F6E4A]" />
                  <h3 className="font-heading font-bold text-base text-[#0F172A]">
                    Kamus Lapangan UMKM (Bahasa Sederhana)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGlossary(false)}
                  className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F1F5F9]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="divide-y divide-[#F1F5F9] mt-2">
                {GLOSSARY_ITEMS.map((item, idx) => (
                  <div key={idx} className="py-3">
                    <div className="font-heading font-bold text-sm text-[#0F6E4A]">
                      {item.term}
                    </div>
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Top Header */}
        <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveFeatureIndex(null)}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0F6E4A] text-white flex items-center justify-center shadow-xs group-hover:bg-[#0B5337] transition">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-extrabold text-base sm:text-lg text-[#0F172A] tracking-tight">
                    LARISPRO 2027
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F6E4A] border border-[#A7F3D0]">
                    Pro Edition
                  </span>
                </div>
                <p className="text-[11px] text-[#64748B] hidden sm:block">
                  @isidompet.in • Panduan Praktis Keramaian Lapak
                </p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowGlossary(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0F6E4A] text-xs font-semibold text-[#334155] transition"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Kamus</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                title="Keluar Akun"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-red-300 hover:text-red-600 text-xs font-semibold text-[#64748B] transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main
          className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {activeFeatureIndex === null ? (
            /* ===============================================================
               HOME SCREEN (BERANDA): STRICTLY FEATURE OPTIONS ONLY
               =============================================================== */
            <div className="space-y-6">
              <div className="border-b border-[#E2E8F0] pb-4">
                <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                  Pilih Menu Alat Lapak
                </h1>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                  Klik salah satu fitur di bawah ini untuk membuka ruang kerjanya.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FEATURES.map((feat, index) => {
                  const IconComponent = feat.icon;
                  const isWide = index === FEATURES.length - 1;
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => {
                        setActiveFeatureIndex(index);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`group text-left bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#0F6E4A] shadow-sm hover:shadow-md p-5 transition flex flex-col justify-between ${
                        isWide ? 'sm:col-span-2 lg:col-span-3' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]/70 text-[#0F6E4A] group-hover:bg-[#0F6E4A] group-hover:text-white flex items-center justify-center transition">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                            {feat.badge}
                          </span>
                        </div>
                        <h2 className="font-heading font-bold text-base text-[#0F172A] group-hover:text-[#0F6E4A] transition">
                          {feat.number}. {feat.title}
                        </h2>
                        <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                          {feat.shortDesc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#0F6E4A]">
                        <span>Buka Fitur</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ===============================================================
               FEATURE WORKSPACE VIEW (WITH BACK TO HOME & SLIDE NAVIGATION)
               =============================================================== */
            <div className="space-y-5">
              {/* Top Feature Navigation Bar */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveFeatureIndex(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#0F6E4A] text-xs sm:text-sm font-heading font-bold transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Menu Utama</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeFeatureIndex === 0}
                    onClick={() => {
                      setActiveFeatureIndex(activeFeatureIndex - 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-2 rounded-xl border border-[#E2E8F0] text-[#334155] hover:border-[#0F6E4A] disabled:opacity-35 disabled:pointer-events-none transition"
                    title="Fitur Sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold tabular-nums px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]">
                    {activeFeatureIndex + 1} / {FEATURES.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeFeatureIndex === FEATURES.length - 1}
                    onClick={() => {
                      setActiveFeatureIndex(activeFeatureIndex + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-2 rounded-xl border border-[#E2E8F0] text-[#334155] hover:border-[#0F6E4A] disabled:opacity-35 disabled:pointer-events-none transition"
                    title="Fitur Berikutnya"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Multi-Product Switcher Bar (Inside Feature View) */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Produk Aktif ({userData.products.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAddingProduct(!isAddingProduct)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0F6E4A] hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Produk Baru</span>
                  </button>
                </div>

                {isAddingProduct && (
                  <form onSubmit={handleAddProduct} className="flex gap-2 mb-3">
                    <input
                      type="text"
                      required
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="Nama produk baru (misal: Nasi Bakar Ayam Suwir)"
                      className="flex-1 px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:border-[#0F6E4A]"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-[#0F6E4A] text-white text-xs font-bold"
                    >
                      Simpan
                    </button>
                  </form>
                )}

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {userData.products.map((prod) => {
                    const isCurrent = prod.id === activeProduct.id;
                    return (
                      <div
                        key={prod.id}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 transition ${
                          isCurrent
                            ? 'bg-[#0F6E4A] text-white border-[#0F6E4A]'
                            : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#0F6E4A]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setUserData((prev) => ({ ...prev, activeProductId: prod.id }))
                          }
                          className="truncate max-w-[180px]"
                        >
                          {prod.name}
                        </button>
                        {userData.products.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(prod.id)}
                            title="Hapus Produk"
                            className={`p-0.5 rounded hover:opacity-80 ${
                              isCurrent ? 'text-emerald-200' : 'text-[#94A3B8]'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Feature Header */}
              <div className="pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F6E4A]">
                  Fitur {currentFeature.number} dari {FEATURES.length} • {currentFeature.badge}
                </span>
                <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-0.5">
                  {currentFeature.title}
                </h1>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  {currentFeature.shortDesc}
                </p>
              </div>

              {/* Active Feature Content */}
              {renderFeatureBody()}

              {/* Bottom Navigation */}
              <div className="pt-4 flex items-center justify-between gap-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setActiveFeatureIndex(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-bold text-[#334155]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali ke Menu Utama</span>
                </button>

                {activeFeatureIndex < FEATURES.length - 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFeatureIndex(activeFeatureIndex + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold shadow-sm"
                  >
                    <span>Lanjut: {FEATURES[activeFeatureIndex + 1].title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-[#E2E8F0] mt-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
            <div>
              <strong>LARISPRO 2027 Pro Edition</strong> • Akun aktif: {sessionEmail}
            </div>
            <div>
              Branding Resmi{' '}
              <span className="font-bold text-[#0F6E4A]">@isidompet.in</span>
            </div>
          </div>
        </footer>
      </div>

      {/* =====================================================================
          DEDICATED FULL-PAGE PRINT SHEET (ONLY VISIBLE WHEN PRINTING PDF)
          ===================================================================== */}
      <div className="hidden print-only-sheet items-center justify-center p-4">
        <div className="w-full h-full">
          <BannerPreviewCard product={activeProduct} isPrintMode />
        </div>
      </div>
    </>
  );
}

// ===========================================================================
// CLEAN EDITORIAL BANNER PREVIEW COMPONENT (SCREEN & A4 PRINT)
// ===========================================================================
function BannerPreviewCard({ product, isPrintMode = false }) {
  const b = product.banner;

  const themeStyles = {
    'emerald-clean': {
      wrapper: 'bg-white border-2 border-[#0F6E4A] text-[#0F172A]',
      topBadge: 'bg-[#ECFDF5] text-[#0F6E4A] border border-[#A7F3D0]',
      divider: 'border-[#E2E8F0]',
      priceBox: 'bg-[#ECFDF5] border border-[#A7F3D0]',
      promoPrice: 'text-[#0F6E4A]',
      normalPrice: 'text-[#64748B]',
      footer: 'bg-[#0F6E4A] text-white'
    },
    'emerald-solid': {
      wrapper: 'bg-[#0F6E4A] border-2 border-[#0B5337] text-white',
      topBadge: 'bg-white/15 text-emerald-50 border border-white/25',
      divider: 'border-white/20',
      priceBox: 'bg-white text-[#0F172A]',
      promoPrice: 'text-[#0F6E4A]',
      normalPrice: 'text-[#64748B]',
      footer: 'bg-[#0B5337] text-emerald-50'
    },
    'ivory-gold': {
      wrapper: 'bg-[#FAF8F3] border-2 border-[#B45309] text-[#1E293B]',
      topBadge: 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]',
      divider: 'border-[#E7E0D0]',
      priceBox: 'bg-white border border-[#FDE68A]',
      promoPrice: 'text-[#B45309]',
      normalPrice: 'text-[#64748B]',
      footer: 'bg-[#92400E] text-amber-50'
    }
  };

  const current = themeStyles[b.theme] || themeStyles['emerald-clean'];

  return (
    <div
      className={`rounded-2xl overflow-hidden flex flex-col justify-between text-center ${
        current.wrapper
      } ${isPrintMode ? 'min-h-[250mm] p-10' : 'p-6 sm:p-10 shadow-sm'}`}
    >
      {/* Top Shop Name */}
      <div className="space-y-3">
        <div
          className={`inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-heading font-extrabold tracking-widest uppercase ${current.topBadge}`}
        >
          {b.shopName || 'NAMA LAPAK'}
        </div>
        <div className={`border-b ${current.divider} pt-2`} />
      </div>

      {/* Main Headline & Product */}
      <div className="my-8 space-y-4">
        <div className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-80">
          {product.name}
        </div>
        <h2 className="font-heading font-extrabold text-2xl sm:text-4xl leading-tight tracking-tight max-w-xl mx-auto">
          {b.headline}
        </h2>
        <p className="text-sm sm:text-base opacity-90 max-w-lg mx-auto leading-relaxed">
          {b.offerText}
        </p>

        {/* Price Callout */}
        <div
          className={`max-w-md mx-auto mt-6 p-5 sm:p-6 rounded-2xl ${current.priceBox}`}
        >
          {Number(b.normalPrice) > Number(b.promoPrice) && (
            <div className={`text-sm sm:text-base line-through tabular-nums ${current.normalPrice}`}>
              Harga Normal {formatRp(b.normalPrice)}
            </div>
          )}
          <div
            className={`font-heading font-extrabold text-3xl sm:text-5xl tabular-nums mt-1 ${current.promoPrice}`}
          >
            {formatRp(b.promoPrice)}
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mt-1.5">
            Harga Spesial Hari Ini • Stok Fresh
          </div>
        </div>
      </div>

      {/* Footer Contact & Location */}
      <div className={`rounded-xl px-4 py-3.5 text-xs sm:text-sm font-semibold ${current.footer}`}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <span>{b.contactInfo}</span>
          <span className="hidden sm:inline opacity-50">•</span>
          <span className="inline-flex items-center gap-1 opacity-90">
            <MapPin className="w-3.5 h-3.5" />
            {product.locationType.split('/')[0].trim()}
          </span>
        </div>
      </div>
    </div>
  );
}