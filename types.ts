
export interface Product {
  id: number;
  name: string;
  desc: string;
  price: number;
  image: string;
  category: 'food' | 'drink'; // Added category
  isBestSeller?: boolean;
  isVegetarian?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  note?: string;
}

export enum TableStatus {
  EMPTY = 'EMPTY',
  OCCUPIED = 'OCCUPIED',
  SELECTED = 'SELECTED'
}

export interface Table {
  id: number;
  name: string;
  status: TableStatus;
  zoneId: number;
}

export interface Zone {
  id: number;
  name: string;
  details: string;
  icon: string;
}
