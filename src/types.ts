export type ServiceCategory =
  | 'joko'
  | 'gamepass_dds_reguler'
  | 'gamepass_dds_kilat'
  | 'gamepass_cdid'
  | 'robux_instant'
  | 'robux_5hari';

export interface PricelistItem {
  id: string;
  name: string;
  price: number;
  category: ServiceCategory;
  subCategory?: string; // e.g. "Drag Drive Simulator", "Car Driving Indonesia"
  itemType?: 'cash' | 'gp' | 'robux' | 'other';
  isComingSoon?: boolean;
}

export interface CartItem {
  item: PricelistItem;
  quantity: number;
}

export interface CheckoutFormData {
  usernameRoblox: string;
  passwordRoblox?: string;
  uangSekarang?: string;
  noWhatsApp?: string;
}
