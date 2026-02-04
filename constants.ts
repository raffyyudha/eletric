import { NavLink, Product, Service, Industry, NewsItem, DownloadItem } from './types';
import {
  Zap,
  Settings,
  ShieldCheck,
  Activity,
  Factory,
  Building2,
  HardHat,
  Landmark
} from 'lucide-react';

export const COMPANY_INFO = {
  name: "PT Trinusa Central International",
  division: "Divisi Distributor LS Electric",
  email: "operation@mytrinusa.com",
  phoneMain: "+62 21 5537983",
  phoneMobile1: "0813-1515-2509",
  phoneMobile2: "+62 851-3333-1275",
  whatsappUrl: "https://wa.me/6281315152509", // Example format
  addressHead: "Karawaci Office Park Blok A 15–17, Lippo Karawaci, Tangerang 15139",
  addressSurabaya: "Ruko Icon 21 MERR Blok R19, Surabaya",
  social: {
    instagram: "@mytrinusa"
  }
};

export const NAV_LINKS: NavLink[] = [
  { label: { id: 'Beranda', en: 'Home' }, path: '/' },
  { label: { id: 'Tentang Kami', en: 'About Us' }, path: '/about' },
  { label: { id: 'Produk LS Electric', en: 'LS Electric Products' }, path: '/products' },
  { label: { id: 'Solusi', en: 'Solutions' }, path: '/solutions' },
  { label: { id: 'Industri', en: 'Industries' }, path: '/industries' },
  { label: { id: 'Hubungi Kami', en: 'Contact Us' }, path: '/contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Metasol MCCB & ELCB',
    category: { id: 'Pemutus Sirkuit', en: 'Circuit Breakers' },
    description: {
      id: 'Circuit Breaker Molded Case (MCCB) dan Earth Leakage Circuit Breaker (ELCB) yang andal dengan jangkauan 30AF hingga 1200AF untuk perlindungan optimal di berbagai aplikasi industri.',
      en: 'Reliable Molded Case Circuit Breakers (MCCB) and Earth Leakage Circuit Breakers (ELCB) from 30AF to 1200AF coverage for optimal protection suitable for various industrial applications.'
    },
    image: '/products/mccb.webp',
    features: [
      { id: 'Jangkauan 30AF - 1200AF', en: '30AF - 1200AF Range' },
      { id: 'Standar IEC 60947', en: 'IEC 60947 Standards' },
      { id: 'Kapasitas Pemutusan Tinggi', en: 'High Breaking Capacity' }
    ]
  },
  {
    id: 'p2',
    name: 'Metasol Contactor & Overload Relay',
    category: { id: 'Kontaktor & Relay', en: 'Contactors & Relays' },
    description: {
      id: 'Kontaktor magnetik kinerja tinggi dan thermal overload relay yang dirancang untuk kontrol motor tangguh dan perlindungan di berbagai lingkungan.',
      en: 'High-performance magnetic contactors and thermal overload relays designed for robust motor control and protection in diverse environments.'
    },
    image: '/products/contactor.webp',
    features: [
      { id: 'Struktur Tertutup', en: 'Sealed Structure' },
      { id: 'Perawatan Mudah', en: 'Easy Maintenance' },
      { id: 'Rentang Voltase Luas', en: 'Wide Voltage Range' }
    ]
  },
  {
    id: 'p3',
    name: 'Susol Contactor & Overload Relay',
    category: { id: 'Kontaktor & Relay', en: 'Contactors & Relays' },
    description: {
      id: 'Seri kontaktor premium Susol yang menawarkan daya tahan superior, ukuran ringkas, dan kapasitas pemutusan tinggi untuk aplikasi industri yang menuntut.',
      en: 'Premium Susol series contactors offering superior durability, compact size, and high breaking capacity for demanding industrial applications.'
    },
    image: '/products/susol_contactor.webp',
    features: [
      { id: 'Daya Tahan Premium', en: 'Premium Durability' },
      { id: 'Kapasitas Pemutusan Tinggi', en: 'High Breaking Capacity' },
      { id: 'Desain Ringkas', en: 'Compact Design' }
    ]
  },
  {
    id: 'p4',
    name: 'Meta-MEC Manual Motor Starter (MMS)',
    category: { id: 'Starter Motor', en: 'Motor Starters' },
    description: {
      id: 'Perlindungan terintegrasi untuk sirkuit motor, secara efektif menggabungkan fungsi pemutus sirkuit dan thermal overload relay menjadi satu unit tunggal.',
      en: 'Integrated protection for motor circuits, effectively combining the functions of a circuit breaker and thermal overload relay into a single unit.'
    },
    image: '/products/mms.webp',
    features: [
      { id: 'Kombinasi Breaker & Relay', en: 'Circuit Breaker & Relay Combo' },
      { id: 'Perlindungan Kegagalan Fase', en: 'Phase Failure Protection' },
      { id: 'Pemasangan DIN Rail', en: 'DIN Rail Mounting' }
    ]
  },
  {
    id: 'p5',
    name: 'Metasol MMS',
    category: { id: 'Starter Motor', en: 'Motor Starters' },
    description: {
      id: 'Manual Motor Starter seri Metasol memberikan perlindungan motor yang ringkas, efisien, dan andal terhadap beban berlebih dan arus pendek.',
      en: 'Metasol series Manual Motor Starters providing compact, efficient, and reliable motor protection against overloads and short circuits.'
    },
    image: '/products/metasol_mms.webp',
    features: [
      { id: 'Efisiensi Ringkas', en: 'Compact Efficiency' },
      { id: 'Perlindungan Arus Pendek', en: 'Short Circuit Protection' },
      { id: 'Perlindungan Beban Berlebih', en: 'Overload Protection' }
    ]
  },
  {
    id: 'p6',
    name: 'MCB (Miniature Circuit Breaker)',
    category: { id: 'Pemutus Sirkuit', en: 'Circuit Breakers' },
    description: {
      id: 'Miniature circuit breaker standar pemasangan DIN-rail yang ideal untuk perlindungan arus berlebih perumahan, komersial, dan industri.',
      en: 'Standard DIN-rail mount miniature circuit breakers ideal for residential, commercial, and industrial overcurrent protection.'
    },
    image: '/products/mcb.webp',
    features: [
      { id: 'Pemasangan DIN Rail', en: 'DIN Rail Mount' },
      { id: 'Pembatasan Arus Kelas 3', en: 'Current Limiting Class 3' },
      { id: 'Penggunaan Residensial & Industri', en: 'Residential & Industrial Use' }
    ]
  },
  {
    id: 'p7',
    name: 'Susol & Metasol ACB',
    category: { id: 'Air Circuit Breakers', en: 'Air Circuit Breakers' },
    description: {
      id: 'Air Circuit Breakers canggih yang memberikan kapasitas pemutusan tinggi, perlindungan cerdas, dan pemantauan daya untuk sistem distribusi daya utama.',
      en: 'Advanced Air Circuit Breakers delivering high breaking capacity, intelligent protection, and power monitoring for main power distribution systems.'
    },
    image: '/products/acb.webp',
    features: [
      { id: 'Kapasitas Pemutusan Tinggi', en: 'High Breaking Capacity' },
      { id: 'Perlindungan Cerdas', en: 'Intelligent Protection' },
      { id: 'Pemantauan Daya', en: 'Power Monitoring' }
    ]
  },
  {
    id: 'p8',
    name: 'Susol Compact ACB',
    category: { id: 'Air Circuit Breakers', en: 'Air Circuit Breakers' },
    description: {
      id: 'Solusi Air Circuit Breaker hemat ruang yang mempertahankan kinerja tinggi dan fitur keselamatan sambil pas di dalam switchboard yang lebih kecil.',
      en: 'A space-saving Air Circuit Breaker solution that maintains high performance and safety features while fitting into smaller switchboards.'
    },
    image: '/products/compact_acb.webp',
    features: [
      { id: 'Ukuran Teroptimalisasi', en: 'Optimized Size' },
      { id: 'Kinerja Tinggi', en: 'High Performance' },
      { id: 'Hemat Ruang', en: 'Space Saving' }
    ]
  },
  {
    id: 'p9',
    name: 'Susol UL ACB',
    category: { id: 'Air Circuit Breakers', en: 'Air Circuit Breakers' },
    description: {
      id: 'Air Circuit Breakers bersertifikat UL yang memenuhi standar keselamatan internasional yang ketat, memastikan kepatuhan dan keandalan global.',
      en: 'UL-certified Air Circuit Breakers meeting stringent international safety standards, ensuring global compliance and reliability.'
    },
    image: '/products/ul_acb.webp',
    features: [
      { id: 'Bersertifikat UL', en: 'UL Certified' },
      { id: 'Kepatuhan Global', en: 'Global Compliance' },
      { id: 'Keselamatan Tingkat Lanjut', en: 'Advanced Safety' }
    ]
  }
];

export const SOLUTIONS: Service[] = [
  {
    title: { id: 'Distribusi Tenaga Listrik', en: 'Power Distribution' },
    description: { id: 'Sistem distribusi MV/LV komprehensif yang memastikan pasokan daya stabil.', en: 'Comprehensive MV/LV distribution systems ensuring stable power supply.' },
    icon: Zap,
    path: '/solutions'
  },
  {
    title: { id: 'Otomasi Industri', en: 'Industrial Automation' },
    description: { id: 'Solusi penggerak dan kontrol canggih untuk memaksimalkan efisiensi manufaktur.', en: 'Advanced drive and control solutions to maximize manufacturing efficiency.' },
    icon: Settings,
    path: '/solutions'
  },
  {
    title: { id: 'Perlindungan Listrik', en: 'Electrical Protection' },
    description: { id: 'Perlindungan sirkuit yang mengutamakan keselamatan untuk personel dan peralatan.', en: 'Safety-first circuit protection for personnel and equipment.' },
    icon: ShieldCheck,
    path: '/solutions'
  },
  {
    title: { id: 'Efisiensi Energi', en: 'Energy Efficiency' },
    description: { id: 'Sistem manajemen energi cerdas untuk mengurangi biaya operasional.', en: 'Smart energy management systems to reduce operational costs.' },
    icon: Activity,
    path: '/solutions'
  },
];

export const INDUSTRIES: Industry[] = [
  {
    title: { id: 'Manufaktur', en: 'Manufacturing' },
    description: { id: 'Daya andal untuk lini produksi berkelanjutan.', en: 'Reliable power for continuous production lines.' },
    image: '/industries/manufacturing.webp'
  },
  {
    title: { id: 'Pertambangan & Migas', en: 'Mining & Oil Gas' },
    description: { id: 'Solusi tangguh untuk lingkungan ekstrem.', en: 'Heavy-duty solutions for harsh environments.' },
    image: '/industries/mining.webp'
  },
  {
    title: { id: 'Gedung Komersial', en: 'Commercial Building' },
    description: { id: 'Distribusi efisien untuk mal dan perkantoran.', en: 'Efficient distribution for malls and offices.' },
    image: '/industries/commercial.webp'
  },
  {
    title: { id: 'Rumah Sakit', en: 'Hospitals' },
    description: { id: 'Stabilitas daya kritis untuk fasilitas kesehatan.', en: 'Critical power stability for healthcare facilities.' },
    image: '/industries/hospital.webp'
  },
];

export const NEWS_ITEMS: NewsItem[] = [];

export const DOWNLOADS: DownloadItem[] = [];