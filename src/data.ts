import { PricelistItem } from './types';

export const CATEGORIES_CONFIG = [
  {
    id: 'joko',
    name: 'JOKO ROBLOX',
    icon: 'Zap',
    badge: 'PROSES JOKI',
    color: 'from-blue-500 to-indigo-600',
    description: '⚠️ Info: Layanan Joko memerlukan login ke akun kamu dan butuh waktu proses pengerjaan (tidak instan langsung masuk).',
  },
  {
    id: 'gamepass_dds_reguler',
    name: 'GP DDS REGULER',
    icon: 'Clock',
    badge: '12.00 - 19.00 WIB',
    color: 'from-sky-500 to-blue-600',
    warning: '⚠️ Wajib cek stok via WA sebelum order',
    description: 'Gamepass Drag Drive Simulator Reguler. Silakan cek stok ke admin via WA sebelum melakukan pesanan.',
  },
  {
    id: 'gamepass_dds_kilat',
    name: 'GP DDS KILAT',
    icon: 'Zap',
    badge: '09.00 - 23.00 WIB',
    color: 'from-cyan-500 to-blue-500',
    description: 'Gamepass Drag Drive Simulator Proses Kilat & Cepat!',
  },
  {
    id: 'gamepass_cdid',
    name: 'GP CDID (GIFT)',
    icon: 'Gift',
    badge: 'KOIN INSTAN',
    color: 'from-blue-600 to-sky-700',
    description: 'Gamepass Car Driving Indonesia langsung masuk berupa gift ingame.',
  },
  {
    id: 'robux_instant',
    name: 'ROBUX INSTANT',
    icon: 'Coins',
    badge: '13.00 - 20.30 WIB',
    color: 'from-indigo-500 to-blue-700',
    description: 'Proses kilat langsung masuk ke akun (Butuh username, password & backup code).',
  },
  {
    id: 'robux_5hari',
    name: 'ROBUX 5 HARI',
    icon: 'Calendar',
    badge: 'PENDING 5 HARI',
    color: 'from-slate-700 to-blue-900',
    description: 'Robux via Gamepass, aman 100% legal dan hemat. Masuk otomatis setelah 5 hari.',
  }
] as const;

export const PRICELIST_DATA: PricelistItem[] = [
  // ==================== JOKO ROBLOX ====================
  // Subcategory: Drag Drive Simulator
  { id: 'joko_dds_300j', name: 'Joko DDS 300 Juta Cash', price: 20000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_500j', name: 'Joko DDS 500 Juta Cash', price: 30000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_700j', name: 'Joko DDS 700 Juta Cash', price: 38000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_1m', name: 'Joko DDS 1 Miliar Cash', price: 60000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_2m', name: 'Joko DDS 2 Miliar Cash', price: 110000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_5m', name: 'Joko DDS 5 Miliar Cash', price: 270000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },

  // Subcategory: Car Driving Indonesia
  { id: 'joko_cdid_10m', name: 'Joko CDID 10 Juta Cash', price: 15000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_20m', name: 'Joko CDID 20 Juta Cash', price: 20000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_50m', name: 'Joko CDID 50 Juta Cash', price: 30000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_100m', name: 'Joko CDID 100 Juta Cash', price: 50000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_200m', name: 'Joko CDID 200 Juta Cash', price: 100000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_400m', name: 'Joko CDID 400 Juta Cash', price: 200000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },

  // Coming Soon
  { id: 'joko_de_soon', name: 'Driving Empire', price: 0, category: 'joko', subCategory: 'Driving Empire', isComingSoon: true },
  { id: 'joko_bei_soon', name: 'Bus Explore Indonesia', price: 0, category: 'joko', subCategory: 'Bus Explore Indonesia', isComingSoon: true },


  // ==================== GAMEPASS DDS REGULER ====================
  // Cash
  { id: 'gp_dds_reg_cash_50j', name: 'DDS Reguler Cash 50 Juta', price: 10000, category: 'gamepass_dds_reguler', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_reg_cash_100j', name: 'DDS Reguler Cash 100 Juta', price: 14000, category: 'gamepass_dds_reguler', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_reg_cash_500j', name: 'DDS Reguler Cash 500 Juta', price: 42000, category: 'gamepass_dds_reguler', subCategory: 'Cash', itemType: 'cash' },
  // GP
  { id: 'gp_dds_reg_gp_susp_boom', name: 'DDS Reguler Suspensi / Boombox', price: 6000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_adv_prem', name: 'DDS Reguler Adv Paint / Premium Accent', price: 10000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_rims_plate', name: 'DDS Reguler Exclusive Rims / Custom Plate', price: 13000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_slot', name: 'DDS Reguler Slot Unlock', price: 14000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_drag', name: 'DDS Reguler DragSpec', price: 16000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_luxury', name: 'DDS Reguler Luxury Pass', price: 17000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_police', name: 'DDS Reguler Police Pass', price: 20000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_reg_gp_2x', name: 'DDS Reguler 2x Paycheck', price: 51000, category: 'gamepass_dds_reguler', subCategory: 'Gamepass', itemType: 'gp' },


  // ==================== GAMEPASS DDS KILAT ====================
  // Cash
  { id: 'gp_dds_kilat_cash_10j', name: 'DDS Kilat Cash 10 Juta', price: 11000, category: 'gamepass_dds_kilat', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_50j', name: 'DDS Kilat Cash 50 Juta', price: 13000, category: 'gamepass_dds_kilat', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_100j', name: 'DDS Kilat Cash 100 Juta', price: 16000, category: 'gamepass_dds_kilat', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_300j', name: 'DDS Kilat Cash 300 Juta', price: 42000, category: 'gamepass_dds_kilat', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_500j', name: 'DDS Kilat Cash 500 Juta', price: 60000, category: 'gamepass_dds_kilat', subCategory: 'Cash', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_1m', name: 'DDS Kilat Cash 1M', price: 110000, category: 'gamepass_dds_kilat', subCategory: 'Cash', itemType: 'cash' },
  // GP
  { id: 'gp_dds_kilat_gp_boom_susp', name: 'DDS Kilat Boombox / Susp Pro', price: 6000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_adv_prem', name: 'DDS Kilat Adv Paint / Premium Accent', price: 11000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_custom_plate', name: 'DDS Kilat Custom Plate / Excl Rims / Slot', price: 14000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_drag', name: 'DDS Kilat DragSpec', price: 18000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_luxury', name: 'DDS Kilat Luxury Pass', price: 20000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_police', name: 'DDS Kilat Police Pass', price: 23000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_2x', name: 'DDS Kilat 2x Paycheck', price: 75000, category: 'gamepass_dds_kilat', subCategory: 'Gamepass', itemType: 'gp' },


  // ==================== GAMEPASS CDID ====================
  { id: 'gp_cdid_luxury_house', name: 'CDID Luxury House', price: 10000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_add_car', name: 'CDID Add Ownable Car', price: 12000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_emergency', name: 'CDID Emergency Vehicle Pass', price: 15500, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_retro', name: 'CDID Retro Pass', price: 18000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_rare', name: 'CDID Rare Imports', price: 20000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_adv_mod', name: 'CDID Adv Mod Pass', price: 25000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_luxury_car', name: 'CDID Luxury Car Pass', price: 26000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_2x_car', name: 'CDID 2x Add Ownable Car', price: 27000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_2x_pay', name: 'CDID 2x Paycheck / +50% Job', price: 37000, category: 'gamepass_cdid', itemType: 'gp' },


  // ==================== ROBUX SERVICE INSTANT ====================
  { id: 'robux_ins_320', name: '320 Rbx Instant', price: 64000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_500', name: '500 Rbx Instant', price: 79900, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_1k', name: '1.000 (1k) Rbx Instant', price: 159000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_1_5k', name: '1.500 (1.5k) Rbx Instant', price: 239000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_2k', name: '2.000 (2k) Rbx Instant', price: 319000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_2_5k', name: '2.500 (2.5k) Rbx Instant', price: 398000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_3k', name: '3.000 (3k) Rbx Instant', price: 477000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_3_5k', name: '3.500 (3.5k) Rbx Instant', price: 557000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_4k', name: '4.000 (4k) Rbx Instant', price: 636000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_5k', name: '5.000 (5k) Rbx Instant', price: 795000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_6k', name: '6.000 (6k) Rbx Instant', price: 955000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_7k', name: '7.000 (7k) Rbx Instant', price: 1115000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_8k', name: '8.000 (8k) Rbx Instant', price: 1275000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_9k', name: '9.000 (9k) Rbx Instant', price: 1430000, category: 'robux_instant', itemType: 'robux' },


  // ==================== ROBUX SERVICE 5 HARI ====================
  { id: 'robux_5h_100', name: '100 Rbx 5 Hari', price: 14500, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_200', name: '200 Rbx 5 Hari', price: 29000, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_300', name: '300 Rbx 5 Hari', price: 43500, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_400', name: '400 Rbx 5 Hari', price: 58000, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_500', name: '500 Rbx 5 Hari', price: 72500, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_600', name: '600 Rbx 5 Hari', price: 87000, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_700', name: '700 Rbx 5 Hari', price: 101500, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_800', name: '800 Rbx 5 Hari', price: 116000, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_900', name: '900 Rbx 5 Hari', price: 130500, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_1k', name: '1.000 (1k) Rbx 5 Hari', price: 143000, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_2k', name: '2.000 (2k) Rbx 5 Hari', price: 280000, category: 'robux_5hari', itemType: 'robux' },
  { id: 'robux_5h_5k', name: '5.000 (5k) Rbx 5 Hari', price: 700000, category: 'robux_5hari', itemType: 'robux' }
];
