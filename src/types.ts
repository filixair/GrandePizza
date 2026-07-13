export interface Pizza {
  id: number;
  number: number;
  name: string;
  ingredients: string[];
  prices: {
    '30': number;
    '40': number;
    '50': number;
  };
  tags: ('WEGE' | 'PIKANTNA' | 'MIESNA' | 'KLASYK' | 'RYBA' | 'SEROWA')[];
}

export interface ExtraTopping {
  id: string;
  name: string;
  type: 'meat_cheese' | 'veg_dough';
  prices: {
    '30': number;
    '40': number;
    '50': number;
  };
}

export interface PizzaSauce {
  name: string;
  price: number;
}

export interface Drink {
  id: string;
  name: string;
  sizes: {
    volume: string;
    price: number;
  }[];
}

export interface Quesadilla {
  id: number;
  name: string;
  ingredients: string[];
  price: number;
}

export type OrderType = 'na_miejscu' | 'na_wynos' | 'dostawa';

export interface CartItem {
  id: string; // Unique ID for this specific configured item in cart
  type: 'pizza' | 'custom_pizza' | 'quesadilla' | 'drink' | 'sauce';
  name: string;
  details?: string; // e.g. "40 cm"
  size?: '30' | '40' | '50';
  quantity: number;
  unitPrice: number;
  customIngredients?: string[]; // For custom pizzas
  addedExtras?: ExtraTopping[]; // Extras added to standard pizza
  selectedSauce?: string;
}

export type OrderStatus = 'pending' | 'received' | 'baking' | 'in_delivery' | 'ready_for_pickup' | 'completed';

export interface OrderDetails {
  id: string;
  items: CartItem[];
  customerName: string;
  phone: string;
  orderType: OrderType;
  address?: string;
  tableNumber?: string;
  totalPrice: number;
  status: OrderStatus;
  timestamp: string;
}
