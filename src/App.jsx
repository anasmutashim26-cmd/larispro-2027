import React, { useState, useEffect, useRef } from 'react';
import {
  Store,
  SlidersHorizontal,
  Megaphone,
  MessageCircle,
  BarChart3,
  TrendingUp,
  TrendingDown,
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
  Sparkles,
  LogOut,
  Lock,
  RefreshCw,
  BookOpen,
  X,
  Send,
  Phone,
  Pencil,
  RotateCcw,
  HelpCircle
} from 'lucide-react';

const VALID_CODES = ['LARIS2027', 'RAMADHAN2027'];
const USERS_KEY = 'larispro_2027_users';
const SESSION_KEY = 'larispro_2027_session';

const PRODUCT_CATEGORIES = {
  makanan: {
    id: 'makanan',
    label: 'Makanan Berat / Lauk',
    unit: 'porsi',
    unitCap: 'Porsi',
    freshState: 'baru matang & hangat',
    benefitPhrase: 'porsi mengenyangkan, bumbu meresap, & bikin nagih',
    complementExample: 'extra sambal, kerupuk, atau lauk pendamping',
    peakMoment: 'jam makan siang & jam pulang kerja',
    videoSteps1: [
      'Persiapan & Cahaya: Letakkan piring/kemasan di meja bersih dekat cahaya terang (sinar matahari pagi/sore atau lampu putih). Pastikan kamera fokus ke makanan (100% tanpa wajah).',
      'Detik 0–2 (Hook Visual): Rekam jarak dekat (close-up) saat tangan menyendok lauk hangat dan uap masakan mengepul.',
      'Detik 3–5 (Bukti Kualitas): Geser kamera perlahan memperlihatkan isian porsi yang penuh, potongan lauk jelas, dan bumbu yang meresap.',
      'Detik 6–7 (Penutup & Harga): Tunjukkan kemasan rapi siap bungkus dengan tulisan harga per porsi yang besar di layar.'
    ],
    videoSteps2: [
      'Persiapan & Cahaya: Siapkan sendok makan di samping kemasan produk sebagai pembanding ukuran asli agar pembeli percaya porsinya.',
      'Detik 0–2 (Hook Visual): Tangan membuka tutup kemasan secara perlahan sehingga isi makanan langsung terlihat penuh.',
      'Detik 3–5 (Bukti Kualitas): Angkat sedikit lauk menggunakan sendok untuk menunjukkan tekstur matang sempurna dan tidak pelit bumbu.',
      'Detik 6–7 (Penutup & Harga): Tutup kemasan rapi dan tampilkan teks patokan lokasi lapak di layar.'
    ],
    bannerHeadline: 'MAKAN ENAK & KENYANG, HARGA TETAP HEMAT',
    bannerOffer: 'Beli 2 Lebih Hemat • Gratis Extra Sambal & Pelengkap Segar'
  },
  minuman: {
    id: 'minuman',
    label: 'Minuman & Es',
    unit: 'cup',
    unitCap: 'Cup',
    freshState: 'baru diracik & dingin segar',
    benefitPhrase: 'segar melegakan dahaga, racikan kental, & bikin melek',
    complementExample: 'extra es batu, jelly, atau topping pilihan',
    peakMoment: 'cuaca siang terik & sore jam pulang kerja',
    videoSteps1: [
      'Persiapan & Cahaya: Gunakan cup bening bersih dengan latar belakang rapi dan cahaya terang agar warna minuman terlihat segar alami.',
      'Detik 0–2 (Hook Visual): Rekam jarak dekat saat es batu masuk ke cup lalu minuman kental dituang perlahan.',
      'Detik 3–5 (Bukti Kualitas): Putar cup perlahan di tangan untuk memperlihatkan bulir embun dingin dan kepekatan racikan.',
      'Detik 6–7 (Penutup & Harga): Pasang tutup cup dengan rapi dan tampilkan harga hemat per cup di layar.'
    ],
    videoSteps2: [
      'Persiapan & Cahaya: Jejerkan 2 ukuran atau bahan baku asli (buah/teh/susu) di meja bersih sebagai bukti kualitas bahan.',
      'Detik 0–2 (Hook Visual): Tangan memegang cup jumbo di dekat bahan asli agar ukuran cup terlihat besar dan meyakinkan.',
      'Detik 3–5 (Bukti Kualitas): Aduk minuman dengan sedotan/sendok panjang untuk memperlihatkan kekentalan isinya.',
      'Detik 6–7 (Penutup & Harga): Tampilkan teks patokan lokasi lapak dan info siap antar area sekitar.'
    ],
    bannerHeadline: 'SEGARNYA BIKIN MELEK, HARGA TETAP HEMAT',
    bannerOffer: 'Beli 2 Lebih Hemat • Gratis Extra Es Batu & Topping Pilihan'
  },
  cemilan: {
    id: 'cemilan',
    label: 'Cemilan & Kue',
    unit: 'bungkus',
    unitCap: 'Bungkus',
    freshState: 'baru matang & renyah gurih',
    benefitPhrase: 'renyah, isian melimpah, & pas buat teman santai',
    complementExample: 'extra saus cocolan, taburan bumbu, atau kemasan ekstra',
    peakMoment: 'jam santai sore & teman ngopi/ngeteh',
    videoSteps1: [
      'Persiapan & Cahaya: Tata cemilan di atas nampan/piring bersih dengan pencahayaan terang dari samping agar tekstur renyahnya menonjol.',
      'Detik 0–2 (Hook Visual): Rekam jarak dekat saat tangan membelah atau mematahkan cemilan sehingga kerenyahan atau lumeran isinya terlihat jelas.',
      'Detik 3–5 (Bukti Kualitas): Tunjukkan isian di bagian dalam yang padat dan melimpah.',
      'Detik 6–7 (Penutup & Harga): Masukkan cemilan ke kemasan rapi dan tampilkan harga per bungkus di layar.'
    ],
    videoSteps2: [
      'Persiapan & Cahaya: Rekam di depan etalase atau meja pengemasan yang bersih dan tertata rapi.',
      'Detik 0–2 (Hook Visual): Sorot tumpukan cemilan yang baru matang di nampan utama.',
      'Detik 3–5 (Bukti Kualitas): Tangan mengisi kemasan sampai penuh dan menambahkan saus/topping pelengkap.',
      'Detik 6–7 (Penutup & Harga): Tampilkan kemasan siap bawa dengan teks harga dan cara pesan WA.'
    ],
    bannerHeadline: 'NGEMIL ENAK & RENYAH, HARGA RAMAH KANTONG',
    bannerOffer: 'Beli 2 Lebih Hemat • Gratis Extra Saus & Topping Lumer'
  },
  parfum: {
    id: 'parfum',
    label: 'Parfum & Body Care',
    unit: 'botol',
    unitCap: 'Botol',
    freshState: 'stok baru & wangi tahan lama',
    benefitPhrase: 'aroma elegan, tidak menyengat, & awet seharian',
    complementExample: 'botol tester mini (vial), pouch cantik, atau stiker label nama',
    peakMoment: 'sebelum berangkat kerja, kuliah, atau acara khusus',
    videoSteps1: [
      'Persiapan & Cahaya: Letakkan botol parfum di atas meja minimalis berwarna terang (putih/kayu bersih) dengan pantulan cahaya lembut.',
      'Detik 0–2 (Hook Visual): Rekam tangan menyemprotkan parfum ke pergelangan tangan atau kerah baju dengan butiran semprotan halus terlihat jelas.',
      'Detik 3–5 (Bukti Kualitas): Sorot botol parfum dari dekat untuk memperlihatkan kejernihan cairan dan tutup botol yang rapat anti-bocor.',
      'Detik 6–7 (Penutup & Harga): Tampilkan ukuran botol (ml) dan harga bersahabat di layar.'
    ],
    videoSteps2: [
      'Persiapan & Cahaya: Susun 3–4 varian aroma terlaris berjejer rapi bersama botol tester kecil di depannya.',
      'Detik 0–2 (Hook Visual): Tangan mengambil satu botol terlaris dan menunjukkan ukuran praktisnya yang mudah masuk saku atau tas.',
      'Detik 3–5 (Bukti Kualitas): Tunjukkan label varian aroma dan jelaskan karakter wanginya lewat teks singkat di layar.',
      'Detik 6–7 (Penutup & Harga): Tampilkan ajakan coba tester gratis di lapak atau pesan lewat WA.'
    ],
    bannerHeadline: 'WANGI ELEGAN SEHARIAN, HARGA TETAP BERSAHABAT',
    bannerOffer: 'Beli 2 Lebih Hemat • Gratis Tester Aroma & Pouch Cantik'
  },
  pakaian: {
    id: 'pakaian',
    label: 'Pakaian & Fashion',
    unit: 'pcs',
    unitCap: 'Pcs',
    freshState: 'koleksi terbaru & bahan adem nyaman',
    benefitPhrase: 'bahan nyaman dipakai, jahitan rapi, & model kekinian',
    complementExample: 'pouch kemasan rapi, aksesoris kecil, atau antar cepat sekitar sini',
    peakMoment: 'akhir pekan, persiapan acara, atau ganti suasana harian',
    videoSteps1: [
      'Persiapan & Cahaya: Gunakan cahaya siang alami yang terang agar warna asli kain terlihat akurat dan tidak pudar di kamera.',
      'Detik 0–2 (Hook Visual): Rekam tangan meraba dan menarik lembut permukaan kain untuk membuktikan bahannya adem, jatuh, dan tidak menerawang.',
      'Detik 3–5 (Bukti Kualitas): Sorot detail kerapian jahitan pada bagian kerah, lengan, atau lipatan bawah.',
      'Detik 6–7 (Penutup & Harga): Tampilkan pilihan warna tersedia dan harga hemat per pcs di layar.'
    ],
    videoSteps2: [
      'Persiapan & Cahaya: Gantung pakaian dengan rapi menggunakan hanger seragam di latar belakang dinding polos bersih.',
      'Detik 0–2 (Hook Visual): Geser kamera dari atas ke bawah untuk memperlihatkan potongan model pakaian secara utuh.',
      'Detik 3–5 (Bukti Kualitas): Tunjukkan lipatan rapi di dalam kemasan siap bawa agar terlihat bersih dan berkelas.',
      'Detik 6–7 (Penutup & Harga): Tampilkan ukuran yang ready dan info bisa cek bahan langsung di lapak.'
    ],
    bannerHeadline: 'BAHAN ADEM & JAHITAN RAPI, HARGA HEMAT',
    bannerOffer: 'Beli 2 Lebih Hemat • Pilihan Warna Lengkap & Nyaman Dipakai'
  },
  lainnya: {
    id: 'lainnya',
    label: 'Produk Harian & Lainnya',
    unit: 'pcs',
    unitCap: 'Pcs',
    freshState: 'stok ready & kualitas terjamin',
    benefitPhrase: 'praktis, awet dipakai, & membantu kebutuhan harian',
    complementExample: 'bonus pelengkap kecil, kemasan rapi, atau antar cepat sekitar sini',
    peakMoment: 'kebutuhan mendadak harian & akhir pekan',
    videoSteps1: [
      'Persiapan & Cahaya: Siapkan meja bersih dengan pencahayaan terang dan latar belakang polos agar produk menjadi pusat perhatian.',
      'Detik 0–2 (Hook Visual): Rekam tangan langsung memakai atau menguji fungsi utama produk secara nyata (100% tanpa wajah).',
      'Detik 3–5 (Bukti Kualitas): Sorot detail bahan, ketebalan, dan kerapian finishing produk dari jarak dekat.',
      'Detik 6–7 (Penutup & Harga): Tampilkan kemasan utuh beserta harga dan cara pesan cepat di layar.'
    ],
    videoSteps2: [
      'Persiapan & Cahaya: Tata seluruh isi kelengkapan dalam 1 paket produk secara sejajar dan rapi di atas meja.',
      'Detik 0–2 (Hook Visual): Tangan menunjuk kelengkapan isi produk satu per satu dengan gerakan mantap.',
      'Detik 3–5 (Bukti Kualitas): Perlihatkan perbandingan ukuran produk di tangan agar pembeli tahu dimensi aslinya.',
      'Detik 6–7 (Penutup & Harga): Tampilkan stok siap ambil hari ini atau antar sekitar lokasi.'
    ],
    bannerHeadline: 'KUALITAS TERJAMIN & PRAKTIS, HARGA HEMAT',
    bannerOffer: 'Beli 2 Lebih Hemat • Stok Ready & Bisa Antar Sekitar Sini'
  }
};

const CATEGORY_LIST = Object.values(PRODUCT_CATEGORIES);

const LOCATION_OPTIONS = [
  'Pinggir Jalan / Dekat Bengkel & Cuci Motor',
  'Depan Sekolah / Kampus / Area Kantor',
  'Perumahan / Komplek / Gang Ramai',
  'Area Olahraga / Gym / Taman Sore',
  'Lapak Rumahan / Pre-Order WhatsApp'
];

const UPSELL_SCENARIO_OPTIONS = [
  'Pembeli bayar di kasir / lapak (Tawarkan tambah 1 lagi atau paket hemat)',
  'Pembeli pesan lewat WhatsApp (Cross-sell pelengkap atau tambah jumlah order)',
  'Pembeli bilang harga agak mahal / masih mikir (Trik nilai tambah & bonus)',
  'Pembeli langganan tetap (Tawarkan stok cadangan keluarga / paket mingguan)'
];

const TREND_OPTIONS = [
  'Mulai Ramai & Ada Kenaikan Pembeli',
  'Stabil / Jalan di Tempat (Segitu-segitu Saja)',
  'Mengalami Penurunan Pembeli / Terasa Sepi',
  'Naik Turun Tidak Menentu (Ramai di Awal, Sepi Kemudian)'
];

const GROWTH_PRESETS = [
  'Sudah punya pelanggan tetap yang repeat order',
  'Produk banyak dipuji enak / berkualitas',
  'Lokasi cukup strategis & mudah dilihat',
  'Pelayanan cepat & kemasan sudah rapi',
  'Mulai rutin posting di Status WA / medsos'
];

const DECLINE_PRESETS = [
  'Orang lewat jarang yang berhenti mampir',
  'Banyak tanya harga tapi batal beli',
  'Pembeli lama jarang pesan ulang lagi',
  'Kalah ramai dibanding pesaing sekitar',
  'Promosi WA / medsos masih sepi respon',
  'Jam tertentu lapak sangat sepi pengunjung'
];

const COMMON_MERCHANT_PROBLEMS = [
  'Lapak sudah buka dan lokasi cukup ramai lalu-lalang, tapi orang lewat jarang yang berhenti mampir.',
  'Banyak calon pembeli yang tanya harga atau lihat-lihat saja, tapi ujungnya batal beli.',
  'Ada pesaing di sekitar yang menjual produk mirip dengan harga jauh lebih murah.',
  'Pembeli hanya datang sekali coba dan belum mau melakukan repeat order (beli ulang).',
  'Promosi di status WA dan medsos sepi respon, bingung cara menarik pembeli baru.'
];

const VIDEO_GOAL_OPTIONS = [
  'Hook Masalah & Solusi (Bikin penonton merasa "Ini yang aku cari!")',
  'Demo Detail & Bukti Kualitas Produk (Close-up tangan tanpa wajah)',
  'Suasana Lapak, Patokan Lokasi & Stok Ready Hari Ini',
  'Bukti Pesanan Siap Kirim & Kepercayaan Pelanggan Sekitar'
];

const BANNER_RATIO_OPTIONS = [
  'Vertikal 3:4 (Poster Depan Lapak, Standing Banner, & Status WA)',
  'Persegi 1:1 (Feed Instagram, Katalog WA, & Brosur Kecil)',
  'Horizontal 16:9 (Spanduk Memanjang Depan Gerobak / Meja Lapak)'
];

const ELEGANT_DESIGN_STYLES = [
  'Minimalis Putih Bersih & Aksen Hijau Emerald Elegan',
  'Putih Gading Hangat (Ivory) & Aksen Emas Halus Berkelas',
  'Hijau Tua Berwibawa (Deep Forest Green) & Tipografi Putih Kontras',
  'Abu-Abu Terang Modern & Hitam Minimalis Editorial'
];

const FEATURES = [
  {
    id: 'data',
    number: 1,
    title: 'Data Lapak & Produk',
    shortDesc: 'Atur jenis produk, harga jual, lokasi lapak, & keunggulan untuk seluruh materi promosi.',
    icon: SlidersHorizontal,
    badge: 'Profil Promosi'
  },
  {
    id: 'magnet',
    number: 2,
    title: 'Magnet Lapak & Strategi Upselling',
    shortDesc: '4 taktik keramaian lapak, 3 skrip upselling psikologi marketing, & generator variasi ChatGPT.',
    icon: Megaphone,
    badge: 'Naikkan Omzet'
  },
  {
    id: 'wa',
    number: 3,
    title: 'Generator 3 Skrip WA Laris',
    shortDesc: 'Skrip waktu ramai, japri pelanggan, grup RT/kantor, & variasi ChatGPT gratis.',
    icon: MessageCircle,
    badge: 'Closing Harian'
  },
  {
    id: 'analysis',
    number: 4,
    title: 'Analisa Perkembangan & Penurunan',
    shortDesc: 'Evaluasi kemajuan vs penurunan usaha Anda lalu dapatkan solusi lengkap lewat ChatGPT Gratis.',
    icon: BarChart3,
    badge: 'Evaluasi & Solusi'
  },
  {
    id: 'video',
    number: 5,
    title: 'Ide Video Promosi Profesional',
    shortDesc: '4 konsep video 7 detik tanpa wajah beserta langkah rekam & pengembangan ChatGPT gratis.',
    icon: Video,
    badge: 'Konten Visual'
  },
  {
    id: 'checklist',
    number: 6,
    title: 'Ceklis Harian & Mentor AI',
    shortDesc: '5 ceklis buka lapak + Konsultasi masalah jualan ke Mentor Marketing ChatGPT.',
    icon: CheckSquare,
    badge: 'Solusi & Disiplin'
  },
  {
    id: 'banner',
    number: 7,
    title: 'Studio Banner AI (ChatGPT)',
    shortDesc: 'Isi form penawaran lalu langsung generate gambar banner realistis, simple, & elegan di ChatGPT.',
    icon: LayoutTemplate,
    badge: 'Banner Profesional'
  }
];

const GLOSSARY_ITEMS = [
  {
    term: 'Hook Visual 2 Detik',
    desc: 'Gerakan pembuka di 2 detik pertama video yang membuat penonton langsung berhenti scrolling dan penasaran melihat produk Anda.'
  },
  {
    term: 'Upselling & Bundling di Kasir',
    desc: 'Teknik menawarkan tambahan 1 satuan lagi, pelengkap, atau paket hemat dengan bahasa ramah saat pembeli sedang membayar agar nilai belanja langsung naik.'
  },
  {
    term: 'Simbiosis Titik Ramai',
    desc: 'Strategi menjemput bola ke tempat orang sudah berkumpul di sekitar lapak (bengkel, cuci motor, sekolah, kantor, atau komplek) lewat layanan antar cepat.'
  },
  {
    term: 'Video Promosi 7 Detik (Tanpa Wajah)',
    desc: 'Video singkat yang fokus menampilkan detail produk dan gerakan tangan (POV) dengan pencahayaan terang serta teks besar di layar.'
  },
  {
    term: 'Analisa Perkembangan & Penurunan',
    desc: 'Kebiasaan mengevaluasi hal apa yang sudah berjalan baik untuk dipertahankan, dan bagian mana yang menurun agar segera diperbaiki strateginya.'
  }
];

const createDefaultProduct = (
  id = 'prod-1',
  name = 'Es Teh Jumbo & Lemon Segar',
  categoryId = 'minuman'
) => {
  const cat = PRODUCT_CATEGORIES[categoryId] || PRODUCT_CATEGORIES.minuman;
  return {
    id,
    name,
    category: cat.id,
    sellingPrice: 8000,
    promoDiscount: 2000,
    uniqueAdvantage: cat.benefitPhrase,
    locationType: LOCATION_OPTIONS[0],
    selectedTactic: 0,
    upsellScenario: UPSELL_SCENARIO_OPTIONS[0],
    waPhone: '',
    waScenario: 'Waktu puncak keramaian & jam pulang aktivitas',
    videoGoal: VIDEO_GOAL_OPTIONS[0],
    businessTrend: TREND_OPTIONS[1],
    businessGrowth:
      'Sudah ada beberapa pelanggan tetap yang repeat order, dan kualitas produk banyak dipuji pembeli.',
    businessDecline:
      'Orang lewat depan lapak masih jarang yang berhenti mampir, dan promosi di Status WA belum banyak yang merespon.',
    businessNotes: '',
    checklist: [false, false, false, false, false],
    merchantProblem: COMMON_MERCHANT_PROBLEMS[0],
    customTexts: {},
    banner: {
      shopName: 'LAPAK BERKAH MANDIRI',
      headline: cat.bannerHeadline,
      offerText: cat.bannerOffer,
      normalPrice: 10000,
      promoPrice: 8000,
      contactInfo: 'WA: 0812-3456-7890 • Buka 09.00 – 21.00 WIB',
      aspectRatio: BANNER_RATIO_OPTIONS[0],
      aiStyle: ELEGANT_DESIGN_STYLES[0]
    }
  };
};

const createInitialUserData = () => ({
  products: [createDefaultProduct()],
  activeProductId: 'prod-1'
});

const formatRp = (num) => {
  const clean = Number.isFinite(num) ? Math.round(num) : 0;
  return 'Rp ' + clean.toLocaleString('id-ID');
};

const buildChatGptUrl = (promptText) => {
  const singleLine = promptText
    .replace(/\r?\n+/g, ' | ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  const safeText =
    singleLine.length > 820 ? singleLine.slice(0, 817) + '...' : singleLine;
  return `https://chatgpt.com/?prompt=${encodeURIComponent(safeText)}`;
};

function ChatGPTMentorCard({
  title,
  subtitle,
  buttonLabel = 'Tanya Mentor ChatGPT Gratis',
  promptValue,
  isCustomized,
  onSavePrompt,
  onResetPrompt,
  onSyncCopyPrompt,
  onCopyPrompt,
  isCopied,
  children
}) {
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [draftPrompt, setDraftPrompt] = useState(promptValue);

  useEffect(() => {
    if (!isEditingPrompt) {
      setDraftPrompt(promptValue);
    }
  }, [promptValue, isEditingPrompt]);

  const chatGptHref = buildChatGptUrl(promptValue);

  return (
    <div className="bg-white rounded-2xl border border-[#0F6E4A]/35 shadow-sm p-5 sm:p-6 space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F6E4A] flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-heading font-bold text-base text-[#0F172A]">
            {title}
          </h3>
          <p className="text-xs text-[#475569] mt-1 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {children}

      <div className="space-y-2 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={chatGptHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onSyncCopyPrompt(promptValue)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs sm:text-sm font-bold transition shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{buttonLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => onCopyPrompt(promptValue)}
            className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#334155] transition"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span className="text-[#0F6E4A]">Prompt Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Salin Prompt Saja</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-[#64748B] leading-relaxed">
          Instruksi otomatis terisi di kotak chat ChatGPT (pastikan sudah login di{' '}
          <span className="font-semibold text-[#334155]">chatgpt.com</span> pada browser ini — jika belum terkirim otomatis, klik ikon panah kirim atau tekan{' '}
          <span className="font-semibold text-[#334155]">Ctrl+V</span>).
        </p>
      </div>

      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 sm:p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F6E4A]">
              Instruksi Otomatis yang Dikirim ke ChatGPT Gratis
            </span>
            {isCustomized && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                Diedit Manual
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isCustomized && !isEditingPrompt && (
              <button
                type="button"
                onClick={onResetPrompt}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#0F6E4A]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Otomatis</span>
              </button>
            )}
            {!isEditingPrompt && (
              <button
                type="button"
                onClick={() => {
                  setDraftPrompt(promptValue);
                  setIsEditingPrompt(true);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F6E4A] hover:underline"
              >
                <Pencil className="w-3 h-3" />
                <span>Edit Prompt</span>
              </button>
            )}
          </div>
        </div>

        {isEditingPrompt ? (
          <div className="space-y-2.5">
            <textarea
              rows={8}
              value={draftPrompt}
              onChange={(e) => setDraftPrompt(e.target.value)}
              className="w-full p-3 rounded-xl border-2 border-[#0F6E4A] bg-white text-xs text-[#0F172A] leading-relaxed focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (draftPrompt.trim()) {
                    onSavePrompt(draftPrompt.trim());
                  }
                  setIsEditingPrompt(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F6E4A] text-white text-xs font-bold"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Simpan Prompt</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftPrompt(promptValue);
                  setIsEditingPrompt(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#475569]"
              >
                <X className="w-3.5 h-3.5" />
                <span>Batal</span>
              </button>
            </div>
          </div>
        ) : (
          <pre className="whitespace-pre-wrap font-sans text-xs text-[#334155] max-h-44 overflow-y-auto pr-1 leading-relaxed">
            {promptValue}
          </pre>
        )}
      </div>
    </div>
  );
}

function EditableReferenceBox({
  value,
  isCustomized,
  onSave,
  onReset,
  onCopy,
  isCopied,
  waHref = '',
  rows = 3,
  textClass = 'font-sans text-xs sm:text-sm text-[#334155]'
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    if (!isEditing) {
      setDraft(value);
    }
  }, [value, isEditing]);

  const handleSaveClick = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSave(trimmed);
    setIsEditing(false);
  };

  const handleCancelClick = () => {
    setDraft(value);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="p-3.5 sm:p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#0F6E4A] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F6E4A]">
            Mode Edit Kalimat
          </span>
          <span className="text-[11px] text-[#64748B]">
            Sesuaikan kata-kata agar pas dengan gaya jualan Anda
          </span>
        </div>
        <textarea
          rows={rows}
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="w-full p-3 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#0F172A] leading-relaxed focus:outline-none focus:border-[#0F6E4A] focus:ring-2 focus:ring-[#0F6E4A]/15"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold transition shadow-sm"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Simpan Perubahan</span>
          </button>
          <button
            type="button"
            onClick={handleCancelClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#94A3B8] text-xs font-semibold text-[#475569] transition"
          >
            <X className="w-3.5 h-3.5" />
            <span>Batal</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#F8FAFC] border-l-4 border-[#0F6E4A] border border-[#E2E8F0] space-y-3">
      {isCustomized && (
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
            Kalimat Diedit
          </span>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#0F6E4A] transition"
            title="Kembalikan ke kalimat otomatis bawaan"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Otomatis</span>
          </button>
        </div>
      )}

      <pre className={`whitespace-pre-wrap leading-relaxed ${textClass}`}>
        {value}
      </pre>

      <div className="pt-1 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setDraft(value);
            setIsEditing(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#334155] hover:text-[#0F6E4A] transition"
        >
          <Pencil className="w-3.5 h-3.5 text-[#0F6E4A]" />
          <span>Edit Kalimat</span>
        </button>

        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#0F172A] transition"
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0F6E4A]" />
              <span className="text-[#0F6E4A]">Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#0F6E4A]" />
              <span>Salin Teks</span>
            </>
          )}
        </button>

        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold transition shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim via WhatsApp</span>
          </a>
        )}
      </div>
    </div>
  );
}

function EditableVideoCard({
  title,
  psychologyAngle,
  steps,
  onScreenText,
  caption,
  isCustomized,
  onSave,
  onReset,
  onCopyAll,
  isCopiedAll
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftScreen, setDraftScreen] = useState(onScreenText);
  const [draftCaption, setDraftCaption] = useState(caption);

  useEffect(() => {
    if (!isEditing) {
      setDraftScreen(onScreenText);
      setDraftCaption(caption);
    }
  }, [onScreenText, caption, isEditing]);

  const handleSave = () => {
    if (!draftScreen.trim() || !draftCaption.trim()) return;
    onSave(draftScreen.trim(), draftCaption.trim());
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#0F6E4A] border border-[#A7F3D0] mb-1.5">
            {psychologyAngle}
          </span>
          <h3 className="font-heading font-bold text-base text-[#0F172A]">
            {title}
          </h3>
        </div>

        {isCustomized && !isEditing && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
              Teks Diedit
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#0F6E4A]"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>

      <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F6E4A]">
          Langkah-Langkah Pembuatan Video (100% Tanpa Wajah &amp; Tanpa Musik):
        </div>
        <ol className="space-y-2">
          {steps.map((stepText, sIdx) => {
            const colonIndex = stepText.indexOf(':');
            const stepTitle = colonIndex !== -1 ? stepText.slice(0, colonIndex + 1) : '';
            const stepBody = colonIndex !== -1 ? stepText.slice(colonIndex + 1) : stepText;
            return (
              <li
                key={sIdx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
              >
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F6E4A] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {sIdx + 1}
                </span>
                <span>
                  {stepTitle && <strong className="text-[#0F172A]">{stepTitle}</strong>}
                  {stepBody}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {isEditing ? (
        <div className="p-4 rounded-xl bg-[#F8FAFC] border-2 border-[#0F6E4A] space-y-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F6E4A] mb-1">
              Edit Teks Besar di Layar Video
            </label>
            <input
              type="text"
              value={draftScreen}
              onChange={(e) => setDraftScreen(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs sm:text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F6E4A] mb-1">
              Edit Caption Lokal
            </label>
            <textarea
              rows={3}
              value={draftCaption}
              onChange={(e) => setDraftCaption(e.target.value)}
              className="w-full p-3 rounded-lg border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#0F172A] leading-relaxed focus:outline-none focus:border-[#0F6E4A]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F6E4A] hover:bg-[#0B5337] text-white text-xs font-bold transition"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Simpan Perubahan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftScreen(onScreenText);
                setDraftCaption(caption);
                setIsEditing(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#475569]"
            >
              <X className="w-3.5 h-3.5" />
              <span>Batal</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="p-3.5 rounded-xl bg-[#ECFDF5]/50 border-l-4 border-[#0F6E4A] border border-[#A7F3D0] space-y-2">
            <p className="text-xs sm:text-sm text-[#334155]">
              <strong className="text-[#0F6E4A]">Teks Besar di Layar Video:</strong>{' '}
              <span className="font-bold text-[#0F172A]">{onScreenText}</span>
            </p>
            <div className="pt-1.5 border-t border-[#A7F3D0]/60">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#0F6E4A] mb-1">
                Caption Lokal Siap Posting:
              </span>
              <p className="text-xs sm:text-sm text-[#334155] whitespace-pre-wrap leading-relaxed">
                {caption}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setDraftScreen(onScreenText);
                setDraftCaption(caption);
                setIsEditing(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#334155] hover:text-[#0F6E4A] transition"
            >
              <Pencil className="w-3.5 h-3.5 text-[#0F6E4A]" />
              <span>Edit Teks &amp; Caption</span>
            </button>

            <button
              type="button"
              onClick={onCopyAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0F6E4A] text-xs font-semibold text-[#0F6E4A] transition"
            >
              {isCopiedAll ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Konsep &amp; Langkah Tersalin
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Salin Konsep &amp; Langkah Video
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [sessionEmail, setSessionEmail] = useState('');
  const [authTab, setAuthTab] = useState('login');
  const [emailInput, setEmailInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [userData, setUserData] = useState(createInitialUserData);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(null);
  const [copiedId, setCopiedId] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [showGlossary, setShowGlossary] = useState(false);

  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('makanan');

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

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
          const hydrated = parsed.products.map((p, idx) => {
            const catId = PRODUCT_CATEGORIES[p.category] ? p.category : 'minuman';
            const base = createDefaultProduct(p.id || `prod-${idx + 1}`, p.name, catId);
            return {
              ...base,
              ...p,
              category: catId,
              uniqueAdvantage: p.uniqueAdvantage || base.uniqueAdvantage,
              promoDiscount:
                typeof p.promoDiscount === 'number' ? p.promoDiscount : base.promoDiscount,
              upsellScenario: p.upsellScenario || UPSELL_SCENARIO_OPTIONS[0],
              videoGoal: p.videoGoal || VIDEO_GOAL_OPTIONS[0],
              businessTrend: p.businessTrend || TREND_OPTIONS[1],
              businessGrowth: p.businessGrowth || base.businessGrowth,
              businessDecline: p.businessDecline || base.businessDecline,
              businessNotes: p.businessNotes || '',
              merchantProblem: p.merchantProblem || COMMON_MERCHANT_PROBLEMS[0],
              customTexts: p.customTexts && typeof p.customTexts === 'object' ? p.customTexts : {},
              banner: {
                ...base.banner,
                ...(p.banner || {}),
                aspectRatio: (p.banner && p.banner.aspectRatio) || BANNER_RATIO_OPTIONS[0],
                aiStyle: (p.banner && p.banner.aiStyle) || ELEGANT_DESIGN_STYLES[0]
              },
              checklist:
                Array.isArray(p.checklist) && p.checklist.length === 5
                  ? p.checklist
                  : [false, false, false, false, false]
            };
          });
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
    }, 4500);
  };

  const syncCopyToClipboard = (text) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {
      // ignore fallback errors
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  const handleCopy = (text, id = 'copy', customToast = 'Teks berhasil disalin ke clipboard!') => {
    syncCopyToClipboard(text);
    setCopiedId(id);
    showToast(customToast);
    setTimeout(() => setCopiedId(''), 2600);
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

  const activeProduct =
    userData.products.find((p) => p.id === userData.activeProductId) ||
    userData.products[0];

  const cat =
    PRODUCT_CATEGORIES[activeProduct.category] || PRODUCT_CATEGORIES.makanan;

  const updateActiveProduct = (patch) => {
    setUserData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === activeProduct.id ? { ...p, ...patch } : p
      )
    }));
  };

  const handleCategoryChange = (newCatId) => {
    const nextCat = PRODUCT_CATEGORIES[newCatId] || PRODUCT_CATEGORIES.makanan;
    const prevCat = PRODUCT_CATEGORIES[activeProduct.category] || PRODUCT_CATEGORIES.makanan;
    const shouldUpdateAdvantage =
      !activeProduct.uniqueAdvantage ||
      activeProduct.uniqueAdvantage === prevCat.benefitPhrase;
    const shouldUpdateBannerHeadline =
      !activeProduct.banner.headline ||
      activeProduct.banner.headline === prevCat.bannerHeadline;
    const shouldUpdateBannerOffer =
      !activeProduct.banner.offerText ||
      activeProduct.banner.offerText === prevCat.bannerOffer;

    updateActiveProduct({
      category: nextCat.id,
      uniqueAdvantage: shouldUpdateAdvantage
        ? nextCat.benefitPhrase
        : activeProduct.uniqueAdvantage,
      banner: {
        ...activeProduct.banner,
        headline: shouldUpdateBannerHeadline
          ? nextCat.bannerHeadline
          : activeProduct.banner.headline,
        offerText: shouldUpdateBannerOffer
          ? nextCat.bannerOffer
          : activeProduct.banner.offerText
      }
    });
    showToast(`Bahasa, skenario video, & satuan disesuaikan untuk ${nextCat.label}.`);
  };

  const isTextCustomized = (key) =>
    Boolean(
      activeProduct.customTexts &&
        Object.prototype.hasOwnProperty.call(activeProduct.customTexts, key)
    );

  const resolveText = (key, defaultVal) =>
    isTextCustomized(key) ? activeProduct.customTexts[key] : defaultVal;

  const saveCustomText = (key, newVal) => {
    updateActiveProduct({
      customTexts: {
        ...(activeProduct.customTexts || {}),
        [key]: newVal
      }
    });
    showToast('Perubahan berhasil disimpan!');
  };

  const resetCustomText = (key) => {
    const nextCustom = { ...(activeProduct.customTexts || {}) };
    delete nextCustom[key];
    updateActiveProduct({ customTexts: nextCustom });
    showToast('Dikembalikan ke teks otomatis bawaan.');
  };

  const handleUpsellScenarioChange = (newScenario) => {
    const nextCustom = { ...(activeProduct.customTexts || {}) };
    delete nextCustom['prompt-upsell'];
    updateActiveProduct({
      upsellScenario: newScenario,
      customTexts: nextCustom
    });
  };

  const handleAnalysisFieldChange = (patch) => {
    const nextCustom = { ...(activeProduct.customTexts || {}) };
    delete nextCustom['prompt-analysis'];
    updateActiveProduct({
      ...patch,
      customTexts: nextCustom
    });
  };

  const appendPresetItem = (fieldName, currentText, presetItem) => {
    const cleanCurrent = (currentText || '').trim();
    if (cleanCurrent.toLowerCase().includes(presetItem.toLowerCase())) {
      showToast('Poin tersebut sudah ada di dalam catatan.');
      return;
    }
    const separator = cleanCurrent
      ? cleanCurrent.endsWith('.') || cleanCurrent.endsWith(',')
        ? ' '
        : ', '
      : '';
    const updated = `${cleanCurrent}${separator}${presetItem}.`;
    handleAnalysisFieldChange({ [fieldName]: updated });
  };

  const handleMerchantProblemChange = (newProblem) => {
    const nextCustom = { ...(activeProduct.customTexts || {}) };
    delete nextCustom['prompt-master'];
    updateActiveProduct({
      merchantProblem: newProblem,
      customTexts: nextCustom
    });
  };

  const handleVideoGoalChange = (newGoal) => {
    const nextCustom = { ...(activeProduct.customTexts || {}) };
    delete nextCustom['prompt-video'];
    updateActiveProduct({
      videoGoal: newGoal,
      customTexts: nextCustom
    });
  };

  const saveVideoCustom = (idx, newScreen, newCaption) => {
    updateActiveProduct({
      customTexts: {
        ...(activeProduct.customTexts || {}),
        [`video-screen-${idx}`]: newScreen,
        [`video-caption-${idx}`]: newCaption
      }
    });
    showToast('Teks layar & caption video berhasil disimpan!');
  };

  const resetVideoCustom = (idx) => {
    const nextCustom = { ...(activeProduct.customTexts || {}) };
    delete nextCustom[`video-screen-${idx}`];
    delete nextCustom[`video-caption-${idx}`];
    updateActiveProduct({ customTexts: nextCustom });
    showToast('Skenario video dikembalikan ke teks otomatis.');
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
    const created = createDefaultProduct(newId, trimmed, newProductCategory);
    setUserData((prev) => ({
      products: [...prev.products, created],
      activeProductId: newId
    }));
    setNewProductName('');
    setIsAddingProduct(false);
    const chosenCat = PRODUCT_CATEGORIES[newProductCategory];
    showToast(`Produk "${trimmed}" (${chosenCat.label}) berhasil ditambahkan.`);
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

  const sellingPrice = Math.max(0, Number(activeProduct.sellingPrice) || 0);
  const promoDiscount = Math.max(0, Number(activeProduct.promoDiscount) || 0);
  const advantageText =
    (activeProduct.uniqueAdvantage || '').trim() || cat.benefitPhrase;

  const handleTouchStart = (e) => {
    if (
      e.target &&
      (e.target.tagName === 'TEXTAREA' ||
        (e.target.tagName === 'INPUT' && e.target.type === 'range'))
    ) {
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
              Aplikasi Praktis Promosi Lapak, Pancing Keramaian Pembeli, &amp; Analisa Pemasaran UMKM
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
              Data produk, profil promosi, dan hasil edit kalimat tersimpan otomatis berdasarkan email.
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

  const hasPromoDiscount = promoDiscount > 0;
  const shortLocation = activeProduct.locationType.split('/')[0].trim();
  const b = activeProduct.banner;

  const tacticsList = [
    {
      title: '1. Taktik "Pancingan Beli 2 Lebih Hemat"',
      desc: hasPromoDiscount
        ? `Tawarkan harga normal ${formatRp(sellingPrice)} untuk 1 ${cat.unit}, atau potong ${formatRp(promoDiscount)} pada pembelian ke-2. Pembeli merasa lebih hemat, omzet per transaksi langsung naik.`
        : `Tawarkan harga normal ${formatRp(sellingPrice)} untuk 1 ${cat.unit}, atau berikan bonus pelengkap spesial pada pembelian ke-2 agar pembeli terdorong belanja lebih banyak.`,
      budgetNote: hasPromoDiscount
        ? `Potongan pancingan: ${formatRp(promoDiscount)} / transaksi`
        : 'Tanpa potong harga — fokus bonus pelengkap'
    },
    {
      title: '2. Taktik "Bonus Pelengkap Biaya Rendah"',
      desc: `Berikan tambahan pelengkap (${cat.complementExample}) bagi pembeli pertama sebelum jam ramai agar mereka terkesan dan bercerita ke orang sekitar.`,
      budgetNote: `Bonus: ${cat.complementExample}`
    },
    {
      title: '3. Taktik "Keramaian Visual 15 Menit Pertama"',
      desc: `Tata stok ${activeProduct.name} rapi di depan meja/etalase dan layani 3–5 pembeli awal (tetangga/kenalan) dengan pelayanan cepat agar lapak terlihat hidup dan mengundang orang lewat berhenti.`,
      budgetNote: 'Fokus tampilan lapak aktif & ramai sejak buka'
    },
    {
      title: '4. Taktik "Simbiosis Titik Ramai Sekitar"',
      desc: `Sasar pelanggan yang sedang berada di area ${activeProduct.locationType.toLowerCase()} dengan pesan antar cepat tanpa minimum order untuk jarak dekat.`,
      budgetNote: 'Tanpa potong harga — fokus kecepatan & kemudahan'
    }
  ];

  const upsellScriptsList = [
    {
      key: 'upsell-1',
      strategyBadge: '1. Strategi Bundling Hemat (Framing Rugi Jika Lewat)',
      defaultText: hasPromoDiscount
        ? `"Kak, mumpung sekalian dibungkus, kalau nambah 1 ${cat.unit} ${activeProduct.name} lagi langsung saya potong ${formatRp(promoDiscount)} khusus transaksi sekarang. Jadi jauh lebih hemat dibanding beli satuan nanti."`
        : `"Kak, mumpung sekalian dibungkus, kalau ambil paket 2 ${cat.unit} ${activeProduct.name} sekarang sekalian saya bonusin ${cat.complementExample} gratis. Lebih puas & hemat waktu."`
    },
    {
      key: 'upsell-2',
      strategyBadge: '2. Strategi Cross-Sell Pelengkap Sempurna',
      defaultText: `"Biar ${activeProduct.name}-nya makin lengkap & maksimal pas dipakai/dinikmati, mau sekalian ditambah ${cat.complementExample} Kak? Stok pelengkapnya pas lagi ready hari ini."`
    },
    {
      key: 'upsell-3',
      strategyBadge: '3. Strategi Stok Keluarga & Kelangkaan Stok Fresh',
      defaultText: `"Mumpung stok ${activeProduct.name} hari ini masih ${cat.freshState} dan belum kehabisan, sekalian bungkus 1 ${cat.unit} ekstra buat orang rumah atau stok besok Kak?"`
    }
  ];

  const defaultUpsellPrompt = `Mentor Strategi Marketing & Upselling UMKM: buatkan 10 variasi kalimat upselling yang natural, ramah (anti-hard selling), dan memakai psikologi marketing (framing hemat, bundling, pelengkap, & kelangkaan stok fresh) untuk produk "${activeProduct.name}" (${cat.label}, harga ${formatRp(sellingPrice)}/${cat.unit}, keunggulan: ${advantageText}, pelengkap: ${cat.complementExample}, ${hasPromoDiscount ? `potongan pancingan ${formatRp(promoDiscount)}, ` : ''}situasi: ${activeProduct.upsellScenario}). Jelaskan singkat trik psikologi di tiap kalimat.`;
  const resolvedUpsellPrompt = resolveText('prompt-upsell', defaultUpsellPrompt);

  const defaultWaScripts = [
    {
      id: 'wa-lapar',
      label: `1. Status WA Waktu Terbaik (${cat.peakMoment})`,
      defaultText: `Ready hari ini (${cat.freshState})!\n\n${activeProduct.name} — cuma ${formatRp(sellingPrice)}/${cat.unit}.\nKeunggulan: ${advantageText}.\n\nStok terbatas biar kualitas selalu terjaga. Yang mau disisihin duluan atau diantar area dekat sini, langsung balas status ini ya!`
    },
    {
      id: 'wa-japri',
      label: '2. Japri Halus Pelanggan Lama (Anti-Spam)',
      defaultText: hasPromoDiscount
        ? `Assalamu'alaikum / Halo Kak, apa kabar? Semoga sehat & lancar terus aktivitasnya ya.\n\nSekadar ngabarin, hari ini lapak buka dan stok ${activeProduct.name} (${cat.freshState}) sudah ready. Khusus pelanggan langganan hari ini ada potongan hemat ${formatRp(promoDiscount)} kalau mau pesan lagi.\n\nKalau pas lagi butuh, kabari aja ya Kak. Terima kasih banyak!`
        : `Assalamu'alaikum / Halo Kak, apa kabar? Semoga sehat & lancar terus aktivitasnya ya.\n\nSekadar ngabarin, hari ini lapak buka dan stok ${activeProduct.name} (${cat.freshState}) sudah ready. Kalau mau disisihin duluan sebelum kehabisan, kabari aja ya Kak. Terima kasih banyak!`
    },
    {
      id: 'wa-grup',
      label: '3. Penawaran Sopan Grup RT / Komplek / Kantor',
      defaultText: `Permisi Bapak/Ibu & rekan-rekan, izin info produk usaha kecil kami hari ini.\n\nReady ${activeProduct.name} (${formatRp(sellingPrice)}/${cat.unit}) — ${advantageText}.\n\nYang mau titip sekalian diantar ke rumah/ruangan tanpa ribet keluar, silakan ketik jumlah pesanannya di WA pribadi saya ya. Terima kasih banyak!`
    }
  ];

  const defaultWaPrompt = `Mentor Copywriting WhatsApp UMKM: buatkan 3 pesan WA siap kirim (1. Status WA singkat, 2. Japri pelanggan lama, 3. Info sopan grup RT/kantor) untuk produk "${activeProduct.name}" (${cat.label}, harga ${formatRp(sellingPrice)}/${cat.unit}, keunggulan: ${advantageText}, ${hasPromoDiscount ? `potongan promo ${formatRp(promoDiscount)}, ` : ''}lokasi ${activeProduct.locationType}, momen: ${activeProduct.waScenario}).`;
  const resolvedWaPrompt = resolveText('prompt-wa', defaultWaPrompt);

  const defaultAnalysisPrompt = `Mentor Analisa & Strategi Pemasaran UMKM: bedah perkembangan dan penurunan usaha saya, lalu berikan solusi pemasaran yang konkret dan mudah dijalankan. DATA USAHA: Produk "${activeProduct.name}" (${cat.label}, harga ${formatRp(sellingPrice)}/${cat.unit}, keunggulan: ${advantageText}, lokasi ${activeProduct.locationType}). KONDISI TREN: ${activeProduct.businessTrend}. PERKEMBANGAN POSITIF: ${activeProduct.businessGrowth}. PENURUNAN / KENDALA: ${activeProduct.businessDecline}.${activeProduct.businessNotes ? ` CATATAN: ${activeProduct.businessNotes}.` : ''} Berikan: 1. Analisa akar penyebab perkembangan & penurunan, 2. Cara mempertahankan hal yang sudah berkembang, 3. 3 solusi promosi lapangan untuk membalikkan penurunan, 4. Contoh kalimat penawaran siap pakai.`;
  const resolvedAnalysisPrompt = resolveText('prompt-analysis', defaultAnalysisPrompt);

  const formattedUnitPrice = formatRp(sellingPrice);
  const defaultVideoScenarios = [
    {
      title: `1. Bongkar Kualitas & Bukti Produk Asli (${cat.label})`,
      psychologyAngle: 'Psikologi Anti-Rugi & Bukti Kualitas Nyata',
      steps: cat.videoSteps1,
      defaultScreenText: `"Cuma ${formattedUnitPrice}/${cat.unit} — Kualitas Asli Tanpa Pelit!"`,
      defaultCaption: `Ready hari ini (${cat.freshState}), harga jujur ${formattedUnitPrice}/${cat.unit} dengan ${advantageText}. Yang di sekitar ${shortLocation}, langsung mampir atau pesan lewat WA ya! #umkm #usahalokal #jualanlaris`
    },
    {
      title: '2. Perbandingan Ukuran Asli & Patokan Lokasi Lapak',
      psychologyAngle: 'Psikologi Kepercayaan & Kemudahan Akses Lokal',
      steps: cat.videoSteps2,
      defaultScreenText: `"Patokan: ${shortLocation} • Ready ${formattedUnitPrice}/${cat.unit}"`,
      defaultCaption: `Nggak perlu jauh-jauh cari yang pasti memuaskan. Patokan lapak kami persis di area ${activeProduct.locationType}. Bisa ambil langsung atau minta antar sekitar sini! #infolokal #lapakumkm`
    },
    {
      title: '3. Paket Hemat Beli 2 Lebih Untung (Pancingan Repeat)',
      psychologyAngle: 'Psikologi Nilai Tambah & Hemat Cerdas',
      steps: [
        'Persiapan & Cahaya: Siapkan 2 kemasan produk berdampingan di atas meja lapak yang bersih dengan pencahayaan terang.',
        'Detik 0–2 (Hook Visual): Tangan menata 2 kemasan sekaligus lalu menunjuk kelengkapan paketnya secara jelas.',
        'Detik 3–5 (Bukti Kualitas): Perlihatkan kelengkapan isi kedua kemasan dari sudut atas (top-angle) agar terlihat melimpah.',
        'Detik 6–7 (Penutup & Harga): Kemas rapi kedua produk dalam satu kantong siap bawa dengan teks penawaran di layar.'
      ],
      defaultScreenText: hasPromoDiscount
        ? `"Ambil 2 Lebih Hemat ${formatRp(promoDiscount)} — Stok Terbatas!"`
        : `"Paket Hemat Beli 2 ${cat.unitCap} — Stok Terbatas!"`,
      defaultCaption: `Banyak pelanggan langganan yang langsung ambil 2 ${cat.unit} ${activeProduct.name} buat stok di rumah karena lebih praktis & puas. Balas status ini atau chat WA sebelum kehabisan! #promolokal #umkmindonesia`
    },
    {
      title: '4. Bukti Pesanan Siap Kirim & Suasana Lapak Aktif',
      psychologyAngle: 'Psikologi Bukti Sosial & Kepercayaan Pembeli Sekitar',
      steps: [
        'Persiapan & Cahaya: Jejerkan pesanan pelanggan yang sudah selesai dikemas rapi di meja depan lapak.',
        'Detik 0–2 (Hook Visual): Geser kamera menyusuri deretan kemasan pesanan siap kirim untuk menunjukkan lapak aktif dan dipercaya pembeli.',
        'Detik 3–5 (Bukti Kualitas): Tangan mengecek kerapian segel kemasan serta kelengkapan pesanan sebelum diantar/diambil.',
        'Detik 6–7 (Penutup & Harga): Sorot tulisan cara pemesanan WhatsApp dan jam buka lapak hari ini.'
      ],
      defaultScreenText: `"Terima Kasih Pelanggan Setia ${shortLocation} • Ready Setiap Hari!"`,
      defaultCaption: `Terima kasih buat warga sekitar ${shortLocation} yang sudah langganan ${activeProduct.name}. Yang mau titip pesan buat hari ini, langsung chat WA ya! #usahalokal #pelanggansetia`
    }
  ];

  const defaultVideoPrompt = `Sutradara Konten Video UMKM: buatkan 3 ide video promosi 7 detik yang profesional, 100% tanpa wajah (fokus tangan & detail produk), dan tanpa musik latar untuk "${activeProduct.name}" (${cat.label}, harga ${formatRp(sellingPrice)}/${cat.unit}, keunggulan: ${advantageText}, lokasi ${activeProduct.locationType}, fokus: ${activeProduct.videoGoal}). Tulis langkah rekam detik 0-7, teks besar di layar, dan caption lokal.`;
  const resolvedVideoPrompt = resolveText('prompt-video', defaultVideoPrompt);

  const dailyChecklistLabels = [
    `Harga & info produk "${activeProduct.name} — ${formatRp(sellingPrice)}/${cat.unit}" sudah terlihat jelas di meja/etalase.`,
    'Area depan lapak bersih, terang, dan tidak terhalang barang yang menutupi pandangan pembeli.',
    'Uang kembalian pecahan kecil (Rp 1.000, Rp 2.000, Rp 5.000, Rp 10.000) sudah siap di laci.',
    'Minimal 1 foto/video singkat 7 detik yang terang dan rapi sudah diunggah ke Status WhatsApp.',
    `Stok produk (${cat.freshState}) & kemasan bersih sudah tertata rapi siap melayani pembeli hari ini.`
  ];

  const defaultMasterAssistantPrompt = `Mentor Marketing UMKM: bantu atasi masalah lapak saya "${activeProduct.merchantProblem}" untuk produk "${activeProduct.name}" (${cat.label}, harga ${formatRp(sellingPrice)}/${cat.unit}, keunggulan: ${advantageText}, ${hasPromoDiscount ? `pancingan promo ${formatRp(promoDiscount)}/transaksi, ` : ''}lokasi ${activeProduct.locationType}). Berikan akar masalah, 3 solusi pemasaran praktis hari ini, dan contoh kalimat penawarannya.`;
  const resolvedMasterAssistantPrompt = resolveText(
    'prompt-master',
    defaultMasterAssistantPrompt
  );

  const defaultBannerAIPrompt = `Buatkan gambar banner promosi komersial yang fotorealistis, simple, dan elegan untuk UMKM. Rasio: ${b.aspectRatio}. Gaya: ${b.aiStyle}, layout bersih tanpa kartun norak, foto studio produk "${activeProduct.name}" (${cat.label}, 100% tanpa wajah). Teks jelas: Nama Lapak "${b.shopName.toUpperCase()}", Headline "${b.headline.toUpperCase()}", Penawaran "${b.offerText}", Harga Coret "${formatRp(b.normalPrice)}", Harga Promo "${formatRp(b.promoPrice)}/${cat.unit}", Kontak "${b.contactInfo} (${shortLocation})".`;
  const resolvedBannerAIPrompt = resolveText('prompt-banner', defaultBannerAIPrompt);

  const currentFeature =
    activeFeatureIndex !== null ? FEATURES[activeFeatureIndex] : null;

  const renderFeatureBody = () => {
    if (!currentFeature) return null;

    switch (currentFeature.id) {
      case 'data':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] mb-1.5">
                    Jenis / Kategori Produk
                  </label>
                  <select
                    value={activeProduct.category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#0F6E4A]/40 text-sm font-bold text-[#0F172A] bg-[#ECFDF5]/40 focus:outline-none focus:border-[#0F6E4A]"
                  >
                    {CATEGORY_LIST.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label} ({item.unit})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Nama Produk Aktif
                  </label>
                  <input
                    type="text"
                    value={activeProduct.name}
                    onChange={(e) => updateActiveProduct({ name: e.target.value })}
                    placeholder="Contoh: Es Teh Jumbo & Lemon Segar"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Harga Jual / {cat.unitCap} (Rp)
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
                    Potongan Pancingan (Opsional, Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={activeProduct.promoDiscount}
                    onChange={(e) =>
                      updateActiveProduct({ promoDiscount: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-bold tabular-nums text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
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

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Keunggulan Utama Produk (Otomatis Dipakai di Upselling, Skrip WA, Video, &amp; Banner)
                </label>
                <input
                  type="text"
                  value={activeProduct.uniqueAdvantage}
                  onChange={(e) => updateActiveProduct({ uniqueAdvantage: e.target.value })}
                  placeholder="Contoh: racikan kental, gula asli, & porsi jumbo"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                />
              </div>
            </div>

            <div className="bg-[#ECFDF5]/60 rounded-2xl border border-[#A7F3D0] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F6E4A]">
                  Ringkasan Profil Promosi Aktif
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#0F6E4A] border border-[#A7F3D0]">
                  Otomatis Terhubung ke Fitur 2 – 7
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white rounded-xl p-3.5 border border-[#E2E8F0]">
                  <span className="text-[#64748B] block">Produk &amp; Satuan</span>
                  <strong className="text-sm text-[#0F172A] block mt-0.5">
                    {activeProduct.name}
                  </strong>
                  <span className="text-[#0F6E4A] font-semibold">
                    {cat.label} ({cat.unit})
                  </span>
                </div>

                <div className="bg-white rounded-xl p-3.5 border border-[#E2E8F0]">
                  <span className="text-[#64748B] block">Harga Jual &amp; Promo</span>
                  <strong className="text-sm text-[#0F172A] tabular-nums block mt-0.5">
                    {formatRp(sellingPrice)} / {cat.unit}
                  </strong>
                  <span className="text-[#0F6E4A] font-semibold">
                    {hasPromoDiscount
                      ? `Pancingan Hemat: ${formatRp(promoDiscount)}`
                      : 'Tanpa potongan (fokus bonus)'}
                  </span>
                </div>

                <div className="bg-white rounded-xl p-3.5 border border-[#E2E8F0]">
                  <span className="text-[#64748B] block">Area Target Pembeli</span>
                  <strong className="text-sm text-[#0F172A] block mt-0.5">
                    {shortLocation}
                  </strong>
                  <span className="text-[#475569] line-clamp-1">{advantageText}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'magnet':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  Pilih 1 dari 4 Taktik Pancingan Keramaian ({cat.label})
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#0F6E4A] border border-[#A7F3D0] tabular-nums">
                  Harga: {formatRp(sellingPrice)}/{cat.unit}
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

            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  3 Skrip Upselling &amp; Bundling Berbasis Strategi Marketing
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Ucapkan ramah saat pembeli sedang membayar atau memesan agar nilai transaksi langsung naik tanpa terkesan memaksa.
                </p>
              </div>

              <div className="space-y-4 pt-1">
                {upsellScriptsList.map((item) => {
                  const resolved = resolveText(item.key, item.defaultText);
                  return (
                    <div key={item.key} className="space-y-1.5">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0F6E4A]">
                        {item.strategyBadge}
                      </span>
                      <EditableReferenceBox
                        value={resolved}
                        isCustomized={isTextCustomized(item.key)}
                        onSave={(val) => saveCustomText(item.key, val)}
                        onReset={() => resetCustomText(item.key)}
                        onCopy={() => handleCopy(resolved, item.key)}
                        isCopied={copiedId === item.key}
                        rows={3}
                        textClass="font-sans text-xs sm:text-sm text-[#0F172A]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <ChatGPTMentorCard
              title="Buat 10 Kalimat Upselling Strategi Marketing di ChatGPT Gratis"
              subtitle={`Pilih situasi jualan Anda di bawah ini, lalu sambungkan ke ChatGPT Gratis untuk mendapatkan 10 kalimat upselling yang natural dan ampuh menaikkan omzet "${activeProduct.name}".`}
              buttonLabel="Buat 10 Kalimat Upselling di ChatGPT Gratis"
              promptValue={resolvedUpsellPrompt}
              isCustomized={isTextCustomized('prompt-upsell')}
              onSavePrompt={(val) => saveCustomText('prompt-upsell', val)}
              onResetPrompt={() => resetCustomText('prompt-upsell')}
              onSyncCopyPrompt={(txt) => {
                syncCopyToClipboard(txt);
                showToast('Membuka ChatGPT & menyalin prompt strategi upselling...');
              }}
              onCopyPrompt={(txt) => handleCopy(txt, 'upsell-prompt')}
              isCopied={copiedId === 'upsell-prompt'}
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Pilih Situasi / Momen Upselling:
                </label>
                <select
                  value={activeProduct.upsellScenario}
                  onChange={(e) => handleUpsellScenarioChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#0F6E4A]"
                >
                  {UPSELL_SCENARIO_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </ChatGPTMentorCard>
          </div>
        );

      case 'wa':
        return (
          <div className="space-y-6">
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

            <div className="space-y-4">
              {defaultWaScripts.map((script) => {
                const resolvedText = resolveText(script.id, script.defaultText);
                const waUrl = activeProduct.waPhone
                  ? `https://wa.me/${activeProduct.waPhone}?text=${encodeURIComponent(resolvedText)}`
                  : `https://wa.me/?text=${encodeURIComponent(resolvedText)}`;
                return (
                  <div
                    key={script.id}
                    className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-3"
                  >
                    <h3 className="font-heading font-bold text-sm sm:text-base text-[#0F172A]">
                      {script.label}
                    </h3>
                    <EditableReferenceBox
                      value={resolvedText}
                      isCustomized={isTextCustomized(script.id)}
                      onSave={(val) => saveCustomText(script.id, val)}
                      onReset={() => resetCustomText(script.id)}
                      onCopy={() => handleCopy(resolvedText, script.id)}
                      isCopied={copiedId === script.id}
                      waHref={waUrl}
                      rows={5}
                    />
                  </div>
                );
              })}
            </div>

            <ChatGPTMentorCard
              title="Gali Variasi Skrip WA Lain di ChatGPT Gratis"
              subtitle={`Pilih momen hari ini, cek atau edit prompt khusus kategori ${cat.label}, lalu langsung buka di ChatGPT Gratis.`}
              buttonLabel="Buat Variasi di ChatGPT Gratis"
              promptValue={resolvedWaPrompt}
              isCustomized={isTextCustomized('prompt-wa')}
              onSavePrompt={(val) => saveCustomText('prompt-wa', val)}
              onResetPrompt={() => resetCustomText('prompt-wa')}
              onSyncCopyPrompt={(txt) => {
                syncCopyToClipboard(txt);
                showToast('Membuka ChatGPT & menyalin prompt ke clipboard...');
              }}
              onCopyPrompt={(txt) => handleCopy(txt, 'wa-prompt')}
              isCopied={copiedId === 'wa-prompt'}
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Pilih Situasi / Momen Hari Ini
                </label>
                <select
                  value={activeProduct.waScenario}
                  onChange={(e) => updateActiveProduct({ waScenario: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#0F6E4A]"
                >
                  <option value="Waktu puncak keramaian & jam pulang aktivitas">
                    Waktu puncak keramaian &amp; jam pulang aktivitas
                  </option>
                  <option value="Stok baru datang / baru jadi masih terbatas">
                    Stok baru datang / baru jadi masih terbatas
                  </option>
                  <option value="Tanggal tua (menekankan harga hemat & kualitas awet/puas)">
                    Tanggal tua (menekankan harga hemat &amp; kualitas puas)
                  </option>
                  <option value="Jumat Berkah / akhir pekan kumpul keluarga & acara">
                    Jumat Berkah / akhir pekan kumpul keluarga &amp; acara
                  </option>
                  <option value="Menyapa pelanggan lama yang sudah 2 minggu tidak order">
                    Menyapa pelanggan lama yang sudah 2 minggu tidak order
                  </option>
                </select>
              </div>
            </ChatGPTMentorCard>
          </div>
        );

      case 'analysis':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] mb-1.5">
                  1. Kondisi Tren Penjualan Usaha Anda Saat Ini
                </label>
                <select
                  value={activeProduct.businessTrend}
                  onChange={(e) =>
                    handleAnalysisFieldChange({ businessTrend: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#0F6E4A]/35 text-sm font-bold text-[#0F172A] bg-[#ECFDF5]/35 focus:outline-none focus:border-[#0F6E4A]"
                >
                  {TREND_OPTIONS.map((trend) => (
                    <option key={trend} value={trend}>
                      {trend}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#0F6E4A]" />
                  <label className="text-xs font-bold uppercase tracking-wider text-[#0F6E4A]">
                    2. Apa Saja Perkembangan / Hal Positif di Usaha Anda?
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {GROWTH_PRESETS.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        appendPresetItem(
                          'businessGrowth',
                          activeProduct.businessGrowth,
                          item
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[11px] font-semibold text-[#065F46] transition"
                    >
                      + {item}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={3}
                  value={activeProduct.businessGrowth}
                  onChange={(e) =>
                    handleAnalysisFieldChange({ businessGrowth: e.target.value })
                  }
                  placeholder="Tulis hal-hal yang sudah berkembang atau berjalan baik di lapak Anda..."
                  className="w-full p-3 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#0F172A] leading-relaxed focus:outline-none focus:border-[#0F6E4A] focus:ring-2 focus:ring-[#0F6E4A]/15"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-[#B45309]" />
                  <label className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                    3. Apa Saja Penurunan / Bagian yang Masih Lemah?
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {DECLINE_PRESETS.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        appendPresetItem(
                          'businessDecline',
                          activeProduct.businessDecline,
                          item
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[11px] font-semibold text-[#92400E] transition"
                    >
                      + {item}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={3}
                  value={activeProduct.businessDecline}
                  onChange={(e) =>
                    handleAnalysisFieldChange({ businessDecline: e.target.value })
                  }
                  placeholder="Tulis bagian mana yang mengalami penurunan pembeli atau terasa masih berat..."
                  className="w-full p-3 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#0F172A] leading-relaxed focus:outline-none focus:border-[#0F6E4A] focus:ring-2 focus:ring-[#0F6E4A]/15"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  4. Catatan Tambahan / Situasi Sekitar Lapak (Opsional)
                </label>
                <input
                  type="text"
                  value={activeProduct.businessNotes}
                  onChange={(e) =>
                    handleAnalysisFieldChange({ businessNotes: e.target.value })
                  }
                  placeholder="Contoh: Baru buka 2 bulan, ada pesaing baru buka di dekat sini, dll."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#ECFDF5]/60 rounded-2xl border border-[#A7F3D0] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#0F6E4A]">
                  <TrendingUp className="w-5 h-5 shrink-0" />
                  <h3 className="font-heading font-bold text-sm">
                    Modal Kekuatan &amp; Perkembangan
                  </h3>
                </div>
                <p className="text-xs text-[#065F46] leading-relaxed">
                  {activeProduct.businessGrowth || 'Belum ada catatan perkembangan diisi.'}
                </p>
                <div className="pt-1 text-[11px] font-semibold text-[#0F6E4A]">
                  Fokus: Pertahankan &amp; jadikan bahan bukti kepercayaan pembeli baru.
                </div>
              </div>

              <div className="bg-[#FFFBEB] rounded-2xl border border-[#FDE68A] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#B45309]">
                  <TrendingDown className="w-5 h-5 shrink-0" />
                  <h3 className="font-heading font-bold text-sm">
                    Titik Penurunan yang Perlu Diperbaiki
                  </h3>
                </div>
                <p className="text-xs text-[#92400E] leading-relaxed">
                  {activeProduct.businessDecline || 'Belum ada catatan penurunan diisi.'}
                </p>
                <div className="pt-1 text-[11px] font-semibold text-[#B45309]">
                  Fokus: Perbaiki daya tarik visual, penawaran, &amp; penjangkauan sekitar.
                </div>
              </div>
            </div>

            <ChatGPTMentorCard
              title="Bedah Analisa & Dapatkan Solusi Lengkap di ChatGPT Gratis"
              subtitle={`Seluruh catatan perkembangan dan penurunan "${activeProduct.name}" (${cat.label}) sudah dirangkum otomatis. Klik tombol di bawah untuk membedah akar penyebabnya dan mendapatkan solusi pemasaran langkah demi langkah.`}
              buttonLabel="Analisa & Cari Solusi di ChatGPT Gratis"
              promptValue={resolvedAnalysisPrompt}
              isCustomized={isTextCustomized('prompt-analysis')}
              onSavePrompt={(val) => saveCustomText('prompt-analysis', val)}
              onResetPrompt={() => resetCustomText('prompt-analysis')}
              onSyncCopyPrompt={(txt) => {
                syncCopyToClipboard(txt);
                showToast('Membuka ChatGPT & menyalin data analisa usaha...');
              }}
              onCopyPrompt={(txt) => handleCopy(txt, 'analysis-prompt')}
              isCopied={copiedId === 'analysis-prompt'}
            />
          </div>
        );

      case 'video':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {defaultVideoScenarios.map((vid, idx) => {
                const screenKey = `video-screen-${idx}`;
                const captionKey = `video-caption-${idx}`;
                const resolvedScreen = resolveText(screenKey, vid.defaultScreenText);
                const resolvedCaption = resolveText(captionKey, vid.defaultCaption);
                const customized =
                  isTextCustomized(screenKey) || isTextCustomized(captionKey);

                return (
                  <EditableVideoCard
                    key={idx}
                    title={vid.title}
                    psychologyAngle={vid.psychologyAngle}
                    steps={vid.steps}
                    onScreenText={resolvedScreen}
                    caption={resolvedCaption}
                    isCustomized={customized}
                    onSave={(newScreen, newCaption) =>
                      saveVideoCustom(idx, newScreen, newCaption)
                    }
                    onReset={() => resetVideoCustom(idx)}
                    onCopyAll={() =>
                      handleCopy(
                        `${vid.title}\n\nLangkah Pembuatan:\n${vid.steps
                          .map((s, i) => `${i + 1}. ${s}`)
                          .join('\n')}\n\nTeks Layar: ${resolvedScreen}\n\nCaption:\n${resolvedCaption}`,
                        `vid-${idx}`
                      )
                    }
                    isCopiedAll={copiedId === `vid-${idx}`}
                  />
                );
              })}
            </div>

            <ChatGPTMentorCard
              title="Kembangkan Ide Video Promosi di ChatGPT Gratis"
              subtitle={`Pilih fokus video yang diinginkan untuk "${activeProduct.name}" (${cat.label}), lalu klik tombol di bawah untuk mendapatkan ide video promosi profesional baru beserta langkah pembuatannya.`}
              buttonLabel="Kembangkan Ide Video di ChatGPT Gratis"
              promptValue={resolvedVideoPrompt}
              isCustomized={isTextCustomized('prompt-video')}
              onSavePrompt={(val) => saveCustomText('prompt-video', val)}
              onResetPrompt={() => resetCustomText('prompt-video')}
              onSyncCopyPrompt={(txt) => {
                syncCopyToClipboard(txt);
                showToast('Membuka ChatGPT & menyalin prompt ke clipboard...');
              }}
              onCopyPrompt={(txt) => handleCopy(txt, 'video-prompt')}
              isCopied={copiedId === 'video-prompt'}
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Pilih Fokus / Sudut Konten Video yang Diinginkan:
                </label>
                <select
                  value={activeProduct.videoGoal}
                  onChange={(e) => handleVideoGoalChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#0F6E4A]"
                >
                  {VIDEO_GOAL_OPTIONS.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>
            </ChatGPTMentorCard>
          </div>
        );

      case 'checklist': {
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

            <ChatGPTMentorCard
              title="Mentor Pakar Marketing Lapak (ChatGPT Gratis)"
              subtitle={`Ceritakan kendala promosi yang sedang Anda hadapi. Mentor AI akan membedah akar masalah dan memberi solusi marketing cerdas khusus kategori ${cat.label}.`}
              buttonLabel="Konsultasi Solusi ke ChatGPT Gratis"
              promptValue={resolvedMasterAssistantPrompt}
              isCustomized={isTextCustomized('prompt-master')}
              onSavePrompt={(val) => saveCustomText('prompt-master', val)}
              onResetPrompt={() => resetCustomText('prompt-master')}
              onSyncCopyPrompt={(txt) => {
                syncCopyToClipboard(txt);
                showToast('Membuka ChatGPT & menyalin prompt ke clipboard...');
              }}
              onCopyPrompt={(txt) => handleCopy(txt, 'master-prompt')}
              isCopied={copiedId === 'master-prompt'}
            >
              <div className="space-y-3 pt-1">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F6E4A] mb-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Pilih Contoh Masalah Umum (Klik Cepat):</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { short: 'Sepi pembeli lewat', full: COMMON_MERCHANT_PROBLEMS[0] },
                      { short: 'Tanya harga lalu batal', full: COMMON_MERCHANT_PROBLEMS[1] },
                      { short: 'Saingan banting harga', full: COMMON_MERCHANT_PROBLEMS[2] },
                      { short: 'Belum repeat order', full: COMMON_MERCHANT_PROBLEMS[3] },
                      { short: 'Promosi WA/medsos sepi', full: COMMON_MERCHANT_PROBLEMS[4] }
                    ].map((preset, idx) => {
                      const isSelected = activeProduct.merchantProblem === preset.full;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleMerchantProblemChange(preset.full)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                            isSelected
                              ? 'bg-[#0F6E4A] text-white border-[#0F6E4A]'
                              : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#0F6E4A]'
                          }`}
                        >
                          {preset.short}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Atau Tulis Detail Kendala Promosi Anda Sendiri:
                  </label>
                  <textarea
                    rows={3}
                    value={activeProduct.merchantProblem}
                    onChange={(e) => handleMerchantProblemChange(e.target.value)}
                    placeholder="Contoh: Pembeli sering bilang harga kemahalan dibanding lapak sebelah, padahal kualitas produk saya lebih unggul..."
                    className="w-full p-3 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#0F172A] leading-relaxed focus:outline-none focus:border-[#0F6E4A] focus:ring-2 focus:ring-[#0F6E4A]/15"
                  />
                </div>
              </div>
            </ChatGPTMentorCard>
          </div>
        );
      }

      case 'banner':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F6E4A]">
                  Langkah 1 • Lengkapi Data Penawaran Banner
                </span>
                <h3 className="font-heading font-bold text-base text-[#0F172A] mt-0.5">
                  Isi Form Banner (Otomatis Dirancang Realistis, Simple, &amp; Elegan)
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Nama Lapak / Brand
                  </label>
                  <input
                    type="text"
                    value={b.shopName}
                    onChange={(e) => updateActiveBanner({ shopName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-semibold focus:outline-none focus:border-[#0F6E4A]"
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#0F6E4A]"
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
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-bold focus:outline-none focus:border-[#0F6E4A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                  Penawaran / Keunggulan Singkat
                </label>
                <input
                  type="text"
                  value={b.offerText}
                  onChange={(e) => updateActiveBanner({ offerText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#0F6E4A]"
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm tabular-nums focus:outline-none focus:border-[#0F6E4A]"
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-bold tabular-nums focus:outline-none focus:border-[#0F6E4A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Format / Ukuran Banner
                  </label>
                  <select
                    value={b.aspectRatio}
                    onChange={(e) => updateActiveBanner({ aspectRatio: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#0F6E4A]"
                  >
                    {BANNER_RATIO_OPTIONS.map((ratio) => (
                      <option key={ratio} value={ratio}>
                        {ratio}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                    Nuansa Warna &amp; Gaya Desain
                  </label>
                  <select
                    value={b.aiStyle}
                    onChange={(e) => updateActiveBanner({ aiStyle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#0F6E4A]"
                  >
                    {ELEGANT_DESIGN_STYLES.map((styleOpt) => (
                      <option key={styleOpt} value={styleOpt}>
                        {styleOpt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <ChatGPTMentorCard
              title="Langkah 2 • Generate Gambar Banner di ChatGPT Gratis"
              subtitle="Seluruh isian form di atas sudah dirangkai otomatis menjadi instruksi desain banner komersial yang fotorealistis, simple, dan elegan. Klik tombol di bawah untuk langsung membuat gambarnya di ChatGPT Gratis."
              buttonLabel="Buat Gambar Banner di ChatGPT Gratis"
              promptValue={resolvedBannerAIPrompt}
              isCustomized={isTextCustomized('prompt-banner')}
              onSavePrompt={(val) => saveCustomText('prompt-banner', val)}
              onResetPrompt={() => resetCustomText('prompt-banner')}
              onSyncCopyPrompt={(txt) => {
                syncCopyToClipboard(txt);
                showToast('Membuka ChatGPT & menyalin prompt banner ke clipboard...');
              }}
              onCopyPrompt={(txt) => handleCopy(txt, 'banner-prompt')}
              isCopied={copiedId === 'banner-prompt'}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8F7] flex flex-col justify-between">
      {toastMsg && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-semibold shadow-lg flex items-center gap-2 border border-slate-700 max-w-[92vw]">
          <Check className="w-4 h-4 text-[#34D399] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {showGlossary && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xl max-w-lg w-full p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#0F6E4A]" />
                <h3 className="font-heading font-bold text-base text-[#0F172A]">
                  Kamus Promosi Lapangan UMKM (Bahasa Sederhana)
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

      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveFeatureIndex(null)}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0F6E4A] text-white flex items-center justify-center shadow-sm group-hover:bg-[#0B5337] transition">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-base sm:text-lg text-[#0F172A] tracking-tight">
                  LARISPRO 2027
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F6E4A] border border-[#A7F3D0]">
                  Pro Edition v2.5
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] hidden sm:block">
                @isidompet.in • Panduan Praktis Promosi &amp; Keramaian Lapak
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

      <main
        className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {activeFeatureIndex === null ? (
          <div className="space-y-6">
            <div className="border-b border-[#E2E8F0] pb-4">
              <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                Pilih Menu Alat Promosi Lapak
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
          <div className="space-y-5">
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

            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Produk Aktif ({userData.products.length})
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F6E4A] border border-[#A7F3D0]">
                    {cat.label}
                  </span>
                </div>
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
                <form
                  onSubmit={handleAddProduct}
                  className="flex flex-col sm:flex-row gap-2 mb-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
                >
                  <select
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
                  >
                    {CATEGORY_LIST.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    placeholder="Nama produk baru (misal: Parfum Baccarat 35ml / Kaos Polos)"
                    className="flex-1 px-3 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm focus:outline-none focus:border-[#0F6E4A]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#0F6E4A] text-white text-xs font-bold shrink-0"
                  >
                    Simpan Produk
                  </button>
                </form>
              )}

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {userData.products.map((prod) => {
                  const isCurrent = prod.id === activeProduct.id;
                  const prodCat =
                    PRODUCT_CATEGORIES[prod.category] || PRODUCT_CATEGORIES.makanan;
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
                        className="truncate max-w-[200px]"
                      >
                        {prod.name}{' '}
                        <span
                          className={`text-[10px] opacity-80 ${
                            isCurrent ? 'text-emerald-100' : 'text-[#64748B]'
                          }`}
                        >
                          ({prodCat.unit})
                        </span>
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

            {renderFeatureBody()}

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

      <footer className="bg-white border-t border-[#E2E8F0] mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <div>
            <strong>LARISPRO 2027 Pro Edition v2.5</strong> • Akun aktif: {sessionEmail}
          </div>
          <div>
            Branding Resmi{' '}
            <span className="font-bold text-[#0F6E4A]">@isidompet.in</span>
          </div>
        </div>
      </footer>
    </div>
  );
}