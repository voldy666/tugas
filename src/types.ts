
export enum Category {
  CPU = 'Prosesor',
  GPU = 'Kartu Grafis',
  RAM = 'Memori',
  STORAGE = 'Penyimpanan',
  MB = 'Motherboard',
  PSU = 'Catu Daya',
  CASE = 'Casing',
  COOLING = 'Pendingin'
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  specs: Record<string, string>;
  stock: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
