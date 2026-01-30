
export enum Category {
  DRESSES = 'Dresses',
  TOPS = 'Tops',
  BOTTOMS = 'Bottoms',
  OUTERWEAR = 'Outerwear',
  ACCESSORIES = 'Accessories'
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface Sale {
  id: string;
  date: string;
  amount: number;
  items: number;
}

export interface Customer {
  id: string;
  name: string;
  lastPurchase: string;
  totalSpent: number;
  preferences: string[];
}

export enum View {
  DASHBOARD = 'dashboard',
  INVENTORY = 'inventory',
  MARKETING = 'marketing',
  STYLING = 'styling',
  CUSTOMERS = 'customers'
}
