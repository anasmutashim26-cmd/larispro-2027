export const VALID_ACCESS_CODES = ['LARIS2027', 'RAMADHAN2027'];
export const PRIMARY_ACCESS_CODE = 'LARIS2027';

export const BUSINESS_CATEGORIES = [
  { id: 'minuman', label: 'Minuman Segar & Es', icon: '🥤', peakHour: '11.30 - 17.30 WIB' },
  { id: 'takjil', label: 'Takjil & Gorengan Hangat', icon: '🥟', peakHour: '15.30 - 18.00 WIB' },
  { id: 'makanan', label: 'Makanan Berat & Lauk', icon: '🍱', peakHour: '11.00 - 13.30 & 17.00 - 20.00 WIB' },
  { id: 'kue', label: 'Kue Kering & Hampers', icon: '🍪', peakHour: 'Sistem PO H-3 s/d H-1' },
  { id: 'warung', label: 'Sembako & Warung Harian', icon: '🛒', peakHour: '06.30 - 10.00 & 16.00 - 20.00 WIB' },
  { id: 'fashion', label: 'Fashion, Hijab & Perlengkapan', icon: '🧕', peakHour: '19.30 - 21.30 WIB' },
  { id: 'jasa', label: 'Jasa & Layanan Sekitar', icon: '🛠️', peakHour: '08.00 - 17.00 WIB' },
];

export const LOCATION_TYPES = [
  { id: 'teras', label: 'Teras Rumah / Dalam Gang', tip: 'Andalkan status WA tetangga, titik Google Maps, & spanduk panah di depan gang.' },
  { id: 'jalan', label: 'Pinggir Jalan / Gerobak', tip: 'Wajib tulisan harga besar terbaca dari jarak 10 meter & aroma/visual mencolok.' },
  { id: 'online', label: 'Online WA & Kurir Lokal', tip: 'Kunci kecepatan balas chat, foto asli tanpa edit berlebihan, & ongkir ditanggung pembeli.' },
];

export const HOOK_STRATEGIES = [
  {
    id: 'tebus_murah',
    title: 'Tebus Murah Pendamping',
    badge: 'Paling Ampuh Naikkan Omzet',
    desc: 'Pembeli wajib beli menu utama harga normal dulu, baru boleh tebus item pendamping harga miring.',
  },
  {
    id: 'early_bird',
    title: 'Bonus 10 Pembeli Pertama',
    badge: 'Bikin Lapak Cepat Antre',
    desc: 'Memancing keramaian di 30 menit pertama buka lapak agar orang lewat mengira dagangan laris manis.',
  },
  {
    id: 'tester_15',
    title: 'Tester Gratis 15 Menit Jam Sepi',
    badge: 'Pecah Telur Pembeli Ragu',
    desc: 'Potong kecil/tuang cup mini khusus orang yang melambat di depan lapak saat jam mulai sepi.',
  },
  {
    id: 'beli_3',
    title: 'Paket Ramean Beli 3 Lebih Hemat',
    badge: 'Cocok Keluarga & Kantor',
    desc: 'Mendorong 1 pembeli membawa pulang 3 porsi sekaligus tanpa merusak harga satuan.',
  },
];

export const DAILY_CHECKLIST_ITEMS = [
  {
    id: 'chk_sign',
    title: 'Papan Harga & Kalimat Pancingan Terpasang Jelas',
    detail: 'Pastikan angka harga bulat (kelipatan Rp 500) terbaca jelas dari jarak 10 meter.',
  },
  {
    id: 'chk_display',
    title: 'Tampilan Stok Awal Terlihat Penuh & Higienis',
    detail: 'Susun kemasan/wadah di bagian depan agar lapak terlihat siap diserbu, bukan sisaan.',
  },
  {
    id: 'chk_wa',
    title: 'Update Status WA 60 Menit Sebelum Jam Ramai',
    detail: 'Posting foto asli proses racik/masak dengan skrip pancingan dari Slide 2.',
  },
  {
    id: 'chk_change',
    title: 'Uang Kembalian Pecahan Kecil Siap di Laci',
    detail: 'Transaksi cepat tanpa nunggu tukar uang mencegah calon pembeli batal mampir.',
  },
  {
    id: 'chk_upsell',
    title: 'Ucapkan Kalimat Tambahan Saat Pembeli Bayar',
    detail: 'Tawarkan menu pendamping atau kartu stempel sebelum pembeli melangkah pergi.',
  },
];

export const INITIAL_CAMPAIGNS = [
  {
    id: 'camp-default-1',
    productName: 'Es Teler Creamy Cup Jumbo',
    category: 'minuman',
    locationType: 'jalan',
    sellingPrice: 15000,
    hpp: 7500,
    targetDailyRevenue: 450000,
    hookStrategy: 'early_bird',
    openHours: '15.00 - 18.00 WIB',
    dailyQuota: 35,
    moodTrigger: 'panas',
    locationNote: 'Depan Minimarket Jl. Poros Utama (Bisa pesan WA, ongkir ditanggung pembeli)',
    stampBuyCount: 5,
    checklistDone: ['chk_sign', 'chk_wa'],
  },
];

export function generateSignboardHooks(campaign, maxSafeHookBudget) {
  const { productName, sellingPrice, hookStrategy, locationType } = campaign;
  const priceText = `Rp ${Number(sellingPrice || 0).toLocaleString('id-ID')}`;
  const bonusNominal = Math.max(1000, Math.floor(maxSafeHookBudget / 500) * 500);
  const bonusText = `Rp ${bonusNominal.toLocaleString('id-ID')}`;

  const hook1 = `BARU RACIK TIAP SORE! ${productName.toUpperCase()} - CUMA ${priceText} (STOK TERBATAS HARI INI)`;

  let hook2 = '';
  if (hookStrategy === 'tebus_murah') {
    hook2 = `BELI 1 ${productName.toUpperCase()}, TEBUS MURAH MENU PENDAMPING MULAI ${bonusText}!`;
  } else if (hookStrategy === 'early_bird') {
    hook2 = `KHUSUS 10 PEMBELI PERTAMA HARI INI: GRATIS EXTRA TOPPING / BONUS SENILAI ${bonusText}!`;
  } else if (hookStrategy === 'tester_15') {
    hook2 = `RAGU RASANYA? COBA TESTER GRATIS DULU DI SINI - COCOK BARU BELI (${priceText})!`;
  } else {
    hook2 = `LEBIH HEMAT BUAT RAMEAN: AMBIL 3 ${productName.toUpperCase()} POTONGAN LANGSUNG ${bonusText}!`;
  }

  const hook3 =
    locationType === 'teras'
      ? `DAPUR RUMAHAN READY! ${productName.toUpperCase()} (${priceText}) - PESAN WA SEKARANG, TINGGAL AMBIL TANPA ANTRE!`
      : `LAPAR / HAUS DI JALAN? MAMPIR 30 DETIK! ${productName.toUpperCase()} CUMA ${priceText} - KEMBALIAN PAS!`;

  return [
    { label: 'Papan Utama (Fokus Urgensi & Harga Jelas)', text: hook1 },
    { label: 'Papan Umpan (Fokus Pancingan Pembeli Baru)', text: hook2 },
    { label: 'Papan Lokasi (Fokus Praktis & Cepat)', text: hook3 },
  ];
}

export function generateWhatsappScripts(campaign, maxSafeHookBudget) {
  const { productName, sellingPrice, openHours, dailyQuota, moodTrigger, locationNote } = campaign;
  const priceText = `Rp ${Number(sellingPrice || 0).toLocaleString('id-ID')}`;
  const bonusNominal = Math.max(1000, Math.floor(maxSafeHookBudget / 500) * 500);
  const bonusText = `Rp ${bonusNominal.toLocaleString('id-ID')}`;

  const openerMap = {
    panas: `Cuaca hari ini terik banget ya... Tenggorokan rasanya butuh yang segar-segar dan dingin.`,
    hujan: `Sore-sore adem gini paling pas ditemani camilan/hidangan yang baru matang dan bikin nagih.`,
    baru_matang: `Alhamdulillah barusan banget selesai racik ${productName} batch hari ini-masih fresh banget!`,
    po_acara: `Yang lagi nyiapin konsumsi acara, rapat kantor, atau kumpul keluarga minggu ini, merapat sebentar ya.`,
  };

  const statusWa = `${openerMap[moodTrigger] || openerMap.baru_matang}

Hari ini saya cuma siapkan *${dailyQuota} porsi ${productName}* (${priceText}/porsi).
Jam buka: *${openHours}*
Lokasi: ${locationNote}

Khusus yang keep lewat WA sebelum jam buka, dapat bonus/potongan senilai *${bonusText}* (selama kuota masih ada).

Mau saya sisihkan berapa porsi sebelum habis? Balas chat ini aja ya 🙏`;

  const japriLama = `Halo Kak, apa kabar? Semoga sehat & lancar terus aktivitasnya ya 😊

Cuma mau kabari, hari ini *${productName}* favorit Kakak ready lagi nih (jam ${openHours}). Stok hari ini dibatasi *${dailyQuota} porsi* aja biar kualitasnya tetap terjaga.

Khusus pelanggan yang pernah order sebelumnya, hari ini ada bonus hemat *${bonusText}* kalau mau sekalian titip buat sore ini. Mau disisihkan berapa porsi Kak?`;

  const grupPenawaran = `*INFO KULINER / KONSUMSI SEKITAR* 🙏
Izin berbagi info buat Bapak/Ibu yang butuh hidangan praktis tanpa ribet masak:

✅ Menu: *${productName}* (Fresh dibuat harian)
✅ Harga Satuan: *${priceText}* (Beli min. 5 porsi dapat potongan/bonus *${bonusText}*)
✅ Jadwal Ready: *${openHours}*
✅ Pengambilan: Ambil langsung di ${locationNote} (atau kirim kurir instan, ongkir ditanggung pemesan).

Cocok buat suguhan tamu, makan siang kantor, atau acara keluarga. Pemesanan bisa langsung japri WA saya ya. Terima kasih!`;

  return { statusWa, japriLama, grupPenawaran };
}