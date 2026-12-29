export type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR';

export type ProductCategory =
  | 'all'
  | 'tailoring'
  | 'clothing'
  | 'footwear'
  | 'accessories'
  | 'lifestyle';

export type AppView =
  | 'showroom'
  | 'shop'
  | 'new-arrivals'
  | 'product'
  | 'about';

export interface ProductColorway {
  name: string;
  swatchClass: string;
  swatchHex: string;
  imageUrl: string;
}

export interface ProductAngle {
  label: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  priceNgn: number;
  compareAtPriceNgn?: number;
  description: string;
  specifications: string;
  originNote: string;
  imageUrl: string;
  angles: ProductAngle[];
  colorways: ProductColorway[];
  sizes: string[];
  isNew?: boolean;
  isFeaturedMobile?: boolean;
  collectionTag: 'Evening Tailoring' | 'Atelier Essentials' | 'Objects & Ritual';
  availability: string;
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  imageUrl: string;
  priceNgn: number;
  color: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  dateLabel: string;
  customerName: string;
  email: string;
  address: string;
  paymentMethod: string;
  currency: CurrencyCode;
  items: CartItem[];
  totalNgn: number;
}
