export const BUSINESS = {
  brandName: "Dimooy Sablon",
  fullName: "KONVEKSI SABLON BEKASI MURAH BERKUALITAS ( DIMOOY SABLON )",
  tagline: "Workshop Konveksi & Sablon Custom — Tambun Selatan, Bekasi",
  whatsappNumber: "6285770090104",
  phoneDisplay: "0857-7009-0104",
  phoneHref: "tel:+6285770090104",
  defaultWaMessage:
    "Halo Dimooy Sablon, saya melihat website Anda dan ingin tanya harga sablon/konveksi.",
  address:
    "Jl. Kp. Bulu No.70, Setiamekar, Kec. Tambun Sel., Kabupaten Bekasi, Jawa Barat 17510",
  shortAddress: "Jl. Kp. Bulu No.70, Setiamekar, Tambun Selatan",
  plusCode: "P2XV+49 Setiamekar, Kabupaten Bekasi, Jawa Barat",
  serviceArea:
    "Tambun Selatan, Bekasi, Jabodetabek & pengiriman seluruh Indonesia",
  rating: "5,0",
  ratingNumeric: 5.0,
  reviewCount: 42,
  photoCount: 76,
  mapsUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJfVxiOuiPaS4R54x95V2LYE4",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=KONVEKSI+SABLON+BEKASI+DIMOOY+SABLON+Tambun+Selatan+Bekasi&t=&z=15&ie=UTF8&iwloc=&output=embed",
  hoursSummary: "Senin – Sabtu, 09.00 – 21.00 WIB",
  closedDay: "Minggu Tutup",
} as const;

export function buildWhatsAppUrl(message: string = BUSINESS.defaultWaMessage) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getJakartaOpenStatus(): {
  isOpen: boolean;
  dayIndex: number;
} | null {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const weekday = parts.find((p) => p.type === "weekday")?.value;
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const dayIndex = weekday ? (dayMap[weekday] ?? -1) : -1;
    if (dayIndex === -1) return null;
    const isOpen = dayIndex >= 1 && dayIndex <= 6 && hour >= 9 && hour < 21;
    return { isOpen, dayIndex };
  } catch {
    return null;
  }
}

export const NAV_LINKS = [
  { id: "layanan", label: "Layanan", href: "#layanan" },
  { id: "keunggulan", label: "Keunggulan", href: "#keunggulan" },
  { id: "cara-order", label: "Cara Order", href: "#cara-order" },
  { id: "testimoni", label: "Testimoni", href: "#testimoni" },
  { id: "lokasi", label: "Lokasi", href: "#lokasi" },
] as const;

export const MARQUEE_ITEMS = [
  "SABLON KAOS CUSTOM",
  "KEMEJA PDH & SERAGAM",
  "JAKET VARSITY & HOODIE",
  "SERAGAM SENAM & JERSEY",
  "RATING 5,0 ★ GOOGLE MAPS",
  "WORKSHOP TAMBUN SELATAN",
  "KIRIM SELURUH INDONESIA",
] as const;

export type ServiceId = "kaos" | "pdh" | "jaket" | "jersey";

export interface ServiceItem {
  id: ServiceId;
  shortLabel: string;
  number: string;
  tag: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  waMessage: string;
  variant: "poster" | "lookbook";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "kaos",
    shortLabel: "Kaos Custom",
    number: "01",
    tag: "Paling Banyak Dipesan",
    title: "Sablon Kaos Custom & Komunitas",
    summary: "Kaos komunitas, otomotif, acara kampus & gathering kantor.",
    description:
      "Dikerjakan langsung di meja sablon rel workshop kami agar hasil cetakan solid, rata, tajam, dan tidak lengket meski dicuci berulang kali.",
    highlights: [
      "Tinta rapi & tidak lengket saat dicuci",
      "Bahan kaos adem dan nyaman dipakai harian",
      "Finishing lipat rapi dengan kemasan plastik satuan",
    ],
    image: "/images/service-kaos.jpg",
    imageAlt:
      "Tumpukan kaos katun custom berbagai warna hasil produksi rapi Dimooy Sablon",
    waMessage:
      "Halo Dimooy Sablon, saya ingin tanya harga & minimal order untuk Sablon Kaos Custom / Komunitas.",
    variant: "poster",
  },
  {
    id: "pdh",
    shortLabel: "Seragam PDH",
    number: "02",
    tag: "Langganan Kampus & Kantor",
    title: "Konveksi Seragam PDH & Kerja",
    summary: "Kemeja PDH BEM, organisasi, dan seragam kerja perusahaan.",
    description:
      "Potongan presisi dengan detail jahitan kuat yang dikerjakan langsung penjahit internal kami—harga bersahabat dengan deadline yang tetap terjaga.",
    highlights: [
      "Pola rapi untuk tampilan tim yang kompak",
      "Jahitan internal workshop yang kuat & konsisten",
      "Terbukti dipercaya organisasi kampus di Bekasi",
    ],
    image: "/images/service-pdh.jpg",
    imageAlt:
      "Deretan kemeja seragam PDH dan baju kerja custom tergantung rapi di rak studio",
    waMessage:
      "Halo Dimooy Sablon, saya ingin tanya harga & minimal order untuk Konveksi Seragam PDH / Kerja.",
    variant: "lookbook",
  },
  {
    id: "jaket",
    shortLabel: "Jaket & Hoodie",
    number: "03",
    tag: "Outerwear Custom",
    title: "Jaket Varsity, Hoodie & Outdoor",
    summary: "Outerwear angkatan, komunitas motor & jaket kerja lapangan.",
    description:
      "Wujudkan identitas tim lewat jaket varsity dua warna, hoodie custom, atau jaket kerja dengan detail rib, kancing, dan quality check menyeluruh.",
    highlights: [
      "Bebas kombinasikan warna badan dan lengan",
      "Nyaman dipakai harian maupun aktivitas outdoor",
      "Dicek per potong sebelum masuk kemasan akhir",
    ],
    image: "/images/service-jaket.jpg",
    imageAlt:
      "Jaket varsity custom biru-putih dan hoodie hitam arang hasil konveksi berkualitas",
    waMessage:
      "Halo Dimooy Sablon, saya ingin tanya harga & minimal order untuk Jaket Varsity / Hoodie / Jaket Kerja.",
    variant: "lookbook",
  },
  {
    id: "jersey",
    shortLabel: "Senam & Jersey",
    number: "04",
    tag: "Aktif & Olahraga",
    title: "Seragam Senam & Jersey Custom",
    summary: "Langganan sanggar senam aerobik & jersey tim lengan panjang.",
    description:
      "Material terasa ringan, sejuk, dan leluasa bergerak saat olahraga. Cocok untuk pembuatan batch baru maupun repeat order anggota tambahan.",
    highlights: [
      "Bahan adem untuk aktivitas fisik & olahraga",
      "Mudah repeat order untuk seragam angkatan baru",
      "Diskusi perpaduan warna & desain sebelum naik cetak",
    ],
    image: "/images/service-jersey.jpg",
    imageAlt:
      "Koleksi jersey olahraga dan seragam senam custom warna kuning amber, hitam, dan putih",
    waMessage:
      "Halo Dimooy Sablon, saya ingin tanya harga & minimal order untuk Seragam Senam / Jersey Custom.",
    variant: "poster",
  },
];

export type AdvantageId = "sablon" | "bahan" | "harga" | "deadline";

export interface ReviewTopic {
  label: string;
  count: number;
  linkedAdvantage: AdvantageId;
}

export const REVIEW_TOPICS: ReviewTopic[] = [
  { label: "Bahan", count: 6, linkedAdvantage: "bahan" },
  { label: "Harga", count: 6, linkedAdvantage: "harga" },
  { label: "Sablonan", count: 4, linkedAdvantage: "sablon" },
  { label: "Hasil", count: 2, linkedAdvantage: "sablon" },
  { label: "Desain", count: 2, linkedAdvantage: "deadline" },
  { label: "Senam Aerobik", count: 2, linkedAdvantage: "bahan" },
];

export interface AdvantageItem {
  id: AdvantageId;
  number: string;
  keyword: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "sablon",
    number: "01",
    keyword: "Meja Rel Workshop",
    title: "Sablon Tajam & Tidak Lengket",
    description:
      "Dicetak langsung di deretan meja sablon rel workshop kami. Hasil sablonan rapi, pekat, dan tidak lengket saat dicuci berulang kali.",
  },
  {
    id: "bahan",
    number: "02",
    keyword: "Repeat Order Tinggi",
    title: "Bahan Adem & Jahitan Rapi",
    description:
      "Dua hal yang paling sering disebut di ulasan pelanggan—kain terasa nyaman dipakai dan jahitan konsisten rapi, membuat sanggar senam hingga komunitas terus berlangganan.",
  },
  {
    id: "harga",
    number: "03",
    keyword: "Tangan Pertama",
    title: "Harga Terjangkau Langsung Produksi",
    description:
      "Semua proses dilakukan di workshop Tambun Selatan tanpa perantara. Ramah untuk anggaran mahasiswa, panitia acara, komunitas, maupun perusahaan.",
  },
  {
    id: "deadline",
    number: "04",
    keyword: "Terjadwal & Amanah",
    title: "Amanah & Tepat Deadline",
    description:
      "Komunikasi terbuka dari penentuan desain sampai finishing. Pesanan selesai sesuai jalur jadwal yang disepakati agar agenda penting Anda tetap aman.",
  },
];

export interface OrderStep {
  number: string;
  title: string;
  caption: string;
  description: string;
}

export const ORDER_STEPS: OrderStep[] = [
  {
    number: "01",
    title: "Kirim Desain & Jumlah via WA",
    caption: "Konsultasi Awal",
    description:
      "Gunakan form brief di samping atau langsung chat admin dengan referensi desain, jenis produk, serta estimasi jumlah.",
  },
  {
    number: "02",
    title: "Pilih Bahan & Jenis Sablon",
    caption: "Penawaran Transparan",
    description:
      "Kami bantu rekomendasikan kain, kombinasi warna, size chart, dan metode cetak paling sesuai dengan kebutuhan serta budget.",
  },
  {
    number: "03",
    title: "Proses Produksi Rapi",
    caption: "Potong · Sablon · Jahit",
    description:
      "Setelah desain dan penawaran disetujui, tim sablon dan penjahit workshop kami langsung mengerjakan pesanan sesuai timeline.",
  },
  {
    number: "04",
    title: "Siap Diambil / Dikirim",
    caption: "QC & Kemasan Satuan",
    description:
      "Pesanan dicek rapi dan dikemas bersih—bisa diambil langsung di Tambun Selatan atau dikirim aman ke seluruh Indonesia.",
  },
];

export const BRIEF_PRODUCTS = [
  "Sablon Kaos Custom",
  "Seragam PDH / Kerja",
  "Jaket Varsity / Hoodie",
  "Seragam Senam / Jersey",
  "Crewneck / Rugby / Polo",
] as const;

export const BRIEF_QUANTITIES = [
  "< 12 pcs",
  "12 – 24 pcs",
  "25 – 50 pcs",
  "51 – 100 pcs",
  "100+ pcs",
] as const;

export const BRIEF_DESIGN_STATES = [
  "Desain sudah siap",
  "Baru referensi / sketsa",
  "Butuh konsultasi dulu",
] as const;

export interface ReviewItem {
  author: string;
  initials: string;
  meta: string;
  timeAgo: string;
  rating: number;
  serviceHint: string;
  quote: string;
  ownerReply?: string;
}

export const FEATURED_REVIEW: ReviewItem = {
  author: "Badan Eksekutif Mahasiswa Ubhara Jaya",
  initials: "BU",
  meta: "2 ulasan · 1 foto",
  timeAgo: "2 tahun lalu",
  rating: 5,
  serviceHint: "Konveksi PDH Kampus",
  quote:
    "bikin pdh disini paling murah sebekasi terus rapih banget! yang pasti deadline tetep pada jalurnyaaaa",
  ownerReply:
    "Makasih Abang Abang BEM UBHARA,,, Tetap kritis, di tunggu orderan selanjutnya",
};

export const SECONDARY_REVIEWS: ReviewItem[] = [
  {
    author: "Diwanto Kurniawan",
    initials: "DK",
    meta: "1 ulasan · 4 foto",
    timeAgo: "2 tahun lalu",
    rating: 5,
    serviceHint: "Kaos & Seragam Senam",
    quote:
      "Alhamdulilaah kaosnya bagus .bahan adem nyaman di pakenya..sablonnya jg bagus jahitan rapih .sdh jadi langganan buat sanggar senam yulianzo aerobic..mantapp sukses trs buat tokonya..",
  },
  {
    author: "yulianzo aerobic yulianzo",
    initials: "YA",
    meta: "1 ulasan · 7 foto",
    timeAgo: "2 tahun lalu",
    rating: 5,
    serviceHint: "Langganan Seragam",
    quote:
      "Pelanggan ku...setiap bikin seragam baru, sllu di konveksi ini..amanah, jahitannya rapih, sablonnya pun mantaap...pokoknya sukses selalu",
  },
  {
    author: "Eva Nurhayati",
    initials: "EN",
    meta: "2 ulasan · 2 foto",
    timeAgo: "2 tahun lalu",
    rating: 5,
    serviceHint: "Sablon Kaos",
    quote:
      "Sablon bagus tidak.lengket klw di cuci pokok ny tidak mengecewakan",
  },
];

export interface OpeningHour {
  day: string;
  shortDay: string;
  dayIndex: number;
  hours: string;
  isClosed?: boolean;
}

export const OPENING_HOURS: OpeningHour[] = [
  { day: "Senin", shortDay: "Sen", dayIndex: 1, hours: "09.00 – 21.00" },
  { day: "Selasa", shortDay: "Sel", dayIndex: 2, hours: "09.00 – 21.00" },
  { day: "Rabu", shortDay: "Rab", dayIndex: 3, hours: "09.00 – 21.00" },
  { day: "Kamis", shortDay: "Kam", dayIndex: 4, hours: "09.00 – 21.00" },
  { day: "Jumat", shortDay: "Jum", dayIndex: 5, hours: "09.00 – 21.00" },
  { day: "Sabtu", shortDay: "Sab", dayIndex: 6, hours: "09.00 – 21.00" },
  { day: "Minggu", shortDay: "Min", dayIndex: 0, hours: "Tutup", isClosed: true },
];
