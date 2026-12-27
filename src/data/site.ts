export type NavLink = {
  href: string;
  label: string;
  footerLabel: string;
};

export type MenuCategoryId = "all" | "coffee" | "non-coffee" | "food";

export type MenuIconKey =
  | "coffee"
  | "citrus"
  | "droplets"
  | "leaf"
  | "heart"
  | "croissant";

export type MenuItem = {
  category: Exclude<MenuCategoryId, "all">;
  name: string;
  price: string;
  description: string;
  specs: string;
  icon: MenuIconKey;
  detail: string;
  image: string;
  tag?: string;
  tagColor?: string;
};

export type PillarIconKey = "verified" | "chair" | "nature";

export type PillarItem = {
  number: string;
  title: string;
  description: string;
  badge: string;
  icon: PillarIconKey;
};

export type GalleryItem = {
  id: string;
  category: string;
  title: string;
  alt: string;
  image: string;
  layout: "featured" | "stacked" | "tile";
};

export const SITE_CONFIG = {
  name: "Senja Coffee",
  shortName: "Senja",
  tagline: "Kissaten & Sentuhan Nordik",
  description:
    "Ruang kopi yang hangat dan nyaman untuk obrolan bermakna, momen kreatif, dan jeda sejenak di dataran tinggi Bandung.",
  location: {
    altitude: "1.200m — Dago Pakar",
    sanctuaryName: "Senja Sanctuary",
    street: "Jl. Dago Pakar Utara No. 42",
    district: "Ciburial, Bandung",
    region: "Jawa Barat, Indonesia 40198",
    shortLabel: "Jl. Dago Pakar Utara No. 42, Bandung",
    amenities: "Parkir tamu gratis • Wi-Fi berkecepatan tinggi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Dago+Pakar+Utara+No.+42,+Ciburial,+Bandung+40198",
  },
  hours: {
    days: "Senin — Minggu",
    summary: "08.00 — 22.00 WIB",
    display: "08.00 — 22.00 WIB",
    note: "Dapur tutup pukul 21.15 WIB. Bar pour-over buka sepanjang hari.",
  },
  contact: {
    phoneDisplay: "+62 812-3456-7890",
    phoneHref: "tel:+6281234567890",
    whatsappHref: "https://wa.me/6281234567890",
    instagramHandle: "@senjacoffee",
    instagramUsername: "senjacoffee",
    instagramUrl: "https://instagram.com/senjacoffee",
  },
  copyrightYear: 2026,
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { href: "#story", label: "Kisah", footerLabel: "Warisan Kissaten" },
  { href: "#menu", label: "Menu", footerLabel: "Menu Single Origin" },
  {
    href: "#experience",
    label: "Suasana",
    footerLabel: "Ritual Seduh Manual",
  },
  { href: "#gallery", label: "Galeri", footerLabel: "Suasana & Ruang" },
  { href: "#location", label: "Lokasi", footerLabel: "Arah & Peta Lokasi" },
] as const;

export const MENU_CATEGORIES: readonly { id: MenuCategoryId; label: string }[] =
  [
    { id: "all", label: "Semua" },
    { id: "coffee", label: "Kopi" },
    { id: "non-coffee", label: "Non-Kopi" },
    { id: "food", label: "Makanan" },
  ] as const;

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    category: "coffee",
    name: "Senja Latte",
    price: "35K",
    description:
      "Perpaduan espresso lembut dengan susu creamy dan sentuhan akhir karamel yang halus.",
    specs: "Espresso Blend",
    icon: "coffee",
    detail: "RP 35.000",
    image: "/images/menu-senja-latte.jpg",
    tag: "Andalan",
    tagColor: "bg-primary/85",
  },
  {
    category: "coffee",
    name: "Espresso Tonic",
    price: "38K",
    description:
      "Kombinasi menyegarkan antara espresso dan kesegaran sitrus berkarbonasi.",
    specs: "Sitrus Soda Segar",
    icon: "citrus",
    detail: "RP 38.000",
    image: "/images/menu-espresso-tonic.jpg",
  },
  {
    category: "coffee",
    name: "Kopi Gula Aren",
    price: "32K",
    description:
      "Espresso berkarakter kuat yang berpadu manis lembut gula aren alami.",
    specs: "Nektar Aren",
    icon: "droplets",
    detail: "RP 32.000",
    image: "/images/menu-brown-sugar.jpg",
  },
  {
    category: "non-coffee",
    name: "Matcha Cloud",
    price: "35K",
    description:
      "Matcha premium creamy dengan tekstur lembut dan rasa akhir yang menyegarkan.",
    specs: "Uji Ceremonial",
    icon: "leaf",
    detail: "RP 35.000",
    image: "/images/menu-matcha-cloud.jpg",
  },
  {
    category: "non-coffee",
    name: "Chocolate Velvet",
    price: "33K",
    description:
      "Minuman cokelat pekat dan lembut yang diracik untuk menemani sore yang santai.",
    specs: "70% Dark Cacao",
    icon: "heart",
    detail: "RP 33.000",
    image: "/images/menu-chocolate-velvet.jpg",
  },
  {
    category: "food",
    name: "Butter Croissant",
    price: "28K",
    description:
      "Pastry renyah berlapis mentega gurih, pas disandingkan dengan kopi pagimu.",
    specs: "Mentega Prancis",
    icon: "croissant",
    detail: "RP 28.000",
    image: "/images/menu-butter-croissant.jpg",
    tag: "Fresh Bake",
    tagColor: "bg-secondary",
  },
] as const;

export const PILLARS: readonly PillarItem[] = [
  {
    number: "01",
    title: "Kopi Racikan Terbaik",
    description:
      "Bahan baku terpilih dan minuman yang disiapkan dengan teliti. Setiap roast single origin dikalibrasi harian untuk menonjolkan karakter rasanya.",
    badge: "Biji Micro-lot",
    icon: "verified",
  },
  {
    number: "02",
    title: "Ruang yang Nyaman",
    description:
      "Sudut yang pas untuk bekerja, berbincang, dan beristirahat. Peredam akustik, furnitur kayu ergonomis, dan pencahayaan alami berpadu selaras.",
    badge: "Desain Kayu Oak Jepang",
    icon: "chair",
  },
  {
    number: "03",
    title: "Momen Berkesan",
    description:
      "Tempat di mana kunjungan sederhana berubah menjadi cerita yang berkesan. Lepas sejenak dari kesibukan dan nikmati waktu saat ini.",
    badge: "Tenang & Penuh Makna",
    icon: "nature",
  },
] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "main-hall",
    category: "Area Interior",
    title: "Ruang Utama Minimalis",
    alt: "Tampilan arsitektural ruang utama Senja Coffee yang minimalis",
    image: "/images/gallery-main-hall.jpg",
    layout: "featured",
  },
  {
    id: "pour-over",
    category: "Seduhan",
    title: "Presisi Seduh V60",
    alt: "Tampak atas ketel pour-over mengepul saat menyeduh kopi V60",
    image: "/images/gallery-pour-over.jpg",
    layout: "stacked",
  },
  {
    id: "croissant",
    category: "Fresh Bake",
    title: "Croissant Hangat Pagi",
    alt: "Croissant mentega renyah yang baru dipanggang di Senja Coffee",
    image: "/images/menu-butter-croissant.jpg",
    layout: "stacked",
  },
  {
    id: "iced-latte",
    category: "Minuman Andalan",
    title: "Iced Senja Latte",
    alt: "Tampilan dekat minuman andalan Iced Senja Latte",
    image: "/images/menu-senja-latte.jpg",
    layout: "tile",
  },
  {
    id: "warm-connection",
    category: "Gaya Hidup",
    title: "Kebersamaan Hangat",
    alt: "Dua sahabat menikmati kopi bersama di bawah cahaya alami pagi",
    image: "/images/experience-friends.jpg",
    layout: "tile",
  },
  {
    id: "origins-cupping",
    category: "Dedikasi",
    title: "Biji Kopi & Cupping",
    alt: "Barista memeriksa biji kopi single-origin sangrai dengan teliti",
    image: "/images/gallery-beans.jpg",
    layout: "tile",
  },
] as const;
