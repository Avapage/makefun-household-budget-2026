// RumahAnggaran seed data: the Hartono household's budget for 2026.
// All figures are in Indonesian rupiah (IDR). November 2026 is the
// current month; June–October carry monthly totals for the trend chart.

export const HOUSEHOLD = {
  name: "Keluarga Hartono",
  city: "Jakarta Selatan",
  members: 4,
  month: "2026-11",
  monthLabel: "November 2026",
  currency: "IDR",
};

export const INCOME = [
  { id: "inc-salary-andi", label: "Gaji — Andi (kantor)", amount: 14000000, day: 25, note: "Diterima tiap tanggal 25" },
  { id: "inc-salary-sari", label: "Gaji — Sari (paruh waktu)", amount: 4500000, day: 28, note: "Diterima tiap tanggal 28" },
];

export const CATEGORIES = [
  { id: "housing", name: "Rumah", icon: "⌂", color: "#2563eb", budget: 4400000, group: "needs" },
  { id: "food", name: "Makanan & Belanja", icon: "◍", color: "#16a34a", budget: 3600000, group: "needs" },
  { id: "transport", name: "Transportasi", icon: "➤", color: "#0891b2", budget: 1400000, group: "needs" },
  { id: "utilities", name: "Listrik, Air & Internet", icon: "⚡", color: "#ca8a04", budget: 950000, group: "needs" },
  { id: "education", name: "Pendidikan Anak", icon: "✎", color: "#7c3aed", budget: 2500000, group: "needs" },
  { id: "health", name: "Kesehatan", icon: "✚", color: "#dc2626", budget: 600000, group: "needs" },
  { id: "fun", name: "Hiburan", icon: "♪", color: "#db2777", budget: 950000, group: "wants" },
  { id: "shopping", name: "Belanja Lainnya", icon: "▣", color: "#ea580c", budget: 900000, group: "wants" },
  { id: "other", name: "Lain-lain", icon: "•", color: "#64748b", budget: 350000, group: "wants" },
];

export const SAVINGS_TARGET = 2500000;

export const BILLS = [
  { id: "bill-rent", name: "Sewa rumah", amount: 4200000, due: 1, paid: true, note: "Transfer ke pemilik" },
  { id: "bill-school", name: "SPP sekolah — Nara & Bimo", amount: 1800000, due: 5, paid: true, note: "Sekolah Pelita Bangsa" },
  { id: "bill-netflix", name: "Netflix (Premium)", amount: 186000, due: 8, paid: true, note: "Paket keluarga" },
  { id: "bill-pln", name: "Listrik PLN", amount: 742000, due: 10, paid: true, note: "Token + tagihan" },
  { id: "bill-pdam", name: "Air PDAM", amount: 186000, due: 12, paid: false, note: "Meteran November" },
  { id: "bill-internet", name: "Internet IndiHome 50 Mbps", amount: 385000, due: 15, paid: false, note: "Tagihan bulanan" },
  { id: "bill-phone", name: "Pulsa & data — 2 nomor", amount: 240000, due: 20, paid: false, note: "Telkomsel" },
  { id: "bill-gym", name: "Gym keluarga", amount: 450000, due: 3, paid: true, note: "Membership bulanan" },
];

export const GOALS = [
  { id: "goal-emergency", name: "Dana darurat", target: 30000000, saved: 18400000, note: "6 bulan pengeluaran pokok" },
  { id: "goal-holiday", name: "Liburan ke Bali", target: 8000000, saved: 3200000, note: "Berangkat Juni 2027" },
  { id: "goal-bike", name: "Motor baru — Honda Beat", target: 15000000, saved: 6750000, note: "Ganti motor lama" },
  { id: "goal-school", name: "Dana pendidikan anak", target: 50000000, saved: 12000000, note: "Untuk kuliah Nara" },
];

// November 2026 spending, newest first. amount is always a spend (positive).
export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-27", label: "Belanja mingguan — Super Indo", category: "food", amount: 486000 },
  { id: "t02", date: "2026-11-27", label: "Gojek — antar Nara ke sekolah", category: "transport", amount: 28000 },
  { id: "t03", date: "2026-11-26", label: "Tokopedia — sepatu sekolah Bimo", category: "shopping", amount: 329000 },
  { id: "t04", date: "2026-11-25", label: "Gaji Andi masuk", category: "income", amount: -14000000 },
  { id: "t05", date: "2026-11-25", label: "Makan malam — Warteg Bahari", category: "food", amount: 64000 },
  { id: "t06", date: "2026-11-24", label: "Bensin Pertalite — motor", category: "transport", amount: 50000 },
  { id: "t07", date: "2026-11-23", label: "Les piano Nara", category: "education", amount: 450000 },
  { id: "t08", date: "2026-11-22", label: "Belanja mingguan — Pasar Minggu", category: "food", amount: 512000 },
  { id: "t09", date: "2026-11-22", label: "Bioskop — nonton bareng keluarga", category: "fun", amount: 210000 },
  { id: "t10", date: "2026-11-21", label: "Apotek — vitamin & obat flu", category: "health", amount: 186000 },
  { id: "t11", date: "2026-11-20", label: "Pulsa Telkomsel — Andi", category: "utilities", amount: 120000 },
  { id: "t30", date: "2026-11-20", label: "Kado ulang tahun — tetangga sebelah", category: "other", amount: 125000 },
  { id: "t12", date: "2026-11-19", label: "Shopee — baju anak", category: "shopping", amount: 274000 },
  { id: "t13", date: "2026-11-18", label: "GrabCar — ke kantor (hujan)", category: "transport", amount: 64000 },
  { id: "t14", date: "2026-11-17", label: "Iuran RT & keamanan", category: "housing", amount: 150000 },
  { id: "t15", date: "2026-11-16", label: "Belanja mingguan — Indomaret", category: "food", amount: 398000 },
  { id: "t16", date: "2026-11-15", label: "Makan siang — Soto Betawi H. Ma'ruf", category: "food", amount: 98000 },
  { id: "t17", date: "2026-11-14", label: "Buku & alat tulis Bimo", category: "education", amount: 212000 },
  { id: "t18", date: "2026-11-13", label: "Servis motor — ganti oli", category: "transport", amount: 185000 },
  { id: "t19", date: "2026-11-12", label: "Air PDAM — tagihan Oktober", category: "utilities", amount: 186000 },
  { id: "t20", date: "2026-11-11", label: "Langganan Spotify Family", category: "fun", amount: 79000 },
  { id: "t21", date: "2026-11-10", label: "Listrik PLN — token 500k", category: "utilities", amount: 500000 },
  { id: "t22", date: "2026-11-09", label: "Belanja mingguan — Super Indo", category: "food", amount: 461000 },
  { id: "t23", date: "2026-11-08", label: "Dokter gigi — kontrol Bimo", category: "health", amount: 350000 },
  { id: "t24", date: "2026-11-07", label: "Parkir & tol — tol Jagorawi", category: "transport", amount: 42000 },
  { id: "t25", date: "2026-11-05", label: "SPP sekolah — November", category: "education", amount: 1800000 },
  { id: "t26", date: "2026-11-03", label: "Gym keluarga — November", category: "fun", amount: 450000 },
  { id: "t27", date: "2026-11-02", label: "Belanja mingguan — Pasar Minggu", category: "food", amount: 534000 },
  { id: "t28", date: "2026-11-01", label: "Sewa rumah — November", category: "housing", amount: 4200000 },
  { id: "t29", date: "2026-11-01", label: "Netflix Premium — November", category: "fun", amount: 186000 },
];

// Monthly totals for the trend chart (June–October 2026, final figures).
export const MONTHLY_TOTALS = [
  { month: "2026-06", label: "Jun", income: 18500000, spent: 15240000 },
  { month: "2026-07", label: "Jul", income: 18500000, spent: 16890000 },
  { month: "2026-08", label: "Agu", income: 18500000, spent: 14780000 },
  { month: "2026-09", label: "Sep", income: 18500000, spent: 15930000 },
  { month: "2026-10", label: "Okt", income: 18500000, spent: 16120000 },
];

export const TIPS = [
  { title: "Belanja mingguan, bukan harian", body: "Keluarga ini menghabiskan Rp 2,39 jt untuk belanja mingguan di bulan November — sekali jalan ke pasar tiap Minggu menahan belanja impulsif di minimarket." },
  { title: "Transportasi sudah di bawah anggaran", body: "Rp 419 rb dari Rp 1,4 jt. Hujan membuat GrabCar naik, tapi bensin dan tol tetap terkendali." },
  { title: "Dana darurat 61% tercapai", body: "Rp 18,4 jt dari target Rp 30 jt. Sisihkan Rp 500 rb lagi bulan ini dan target tercapai Maret 2027." },
  { title: "Hiburan hampir penuh", body: "Rp 925 rb dari Rp 950 rb — bioskop dan gym di awal bulan. Tahan dulu langganan baru sampai Desember." },
];
