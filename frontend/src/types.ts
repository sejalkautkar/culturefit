export type Gender = 'men' | 'women';

export type Slot = 'top' | 'bottom' | 'shoe' | 'accessory';

export type CatalogSlotKey = 'tops' | 'bottoms' | 'shoes' | 'accessories';

export type ViewMode = 'entry' | 'looks' | 'studio' | 'pdp' | 'final' | 'saved';

export interface Product {
  id: string;
  brand: string;
  name: string;
  price: number;
  mrp: number;
  emi: number;
  xpress: boolean;
  style: string[];
  color: string;
  sizes: string[];
  image: string;
  desc: string;
}

export type GenderCatalog = Record<CatalogSlotKey, Product[]>;
export type CatalogData = Record<Gender, GenderCatalog>;

export interface EditorialLook {
  id: string;
  gender: Gender;
  title: string;
  subtitle: string;
  occasion: string;
  cover: string;
  pieces: Record<Slot, string>;
}

export interface LookPieces {
  top: Product;
  bottom: Product;
  shoe: Product;
  accessory: Product;
}

export interface GeneratedLook {
  id: string;
  title: string;
  tag: string;
  gender: Gender;
  pieces: LookPieces;
  savedAt?: string;
}

export interface PinterestPreset {
  id: string;
  label: string;
  tags: string[];
  image: string;
  prompt: string;
}

export interface CartEntry {
  product: Product;
  size: string;
  qty: number;
}
