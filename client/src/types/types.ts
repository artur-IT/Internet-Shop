// 1 Product in shop offer types
export interface Product {
  id: string;
  name: string;
  slug: string; // unique
  description: string;
  price: number;
  oldPrice?: number;
  icon: string;
  categoryId: string;
  inStock: boolean;
  rating?: number;
  reviews?: number;
  // for homepage slider / "deal of the day"
  isNew?: boolean;
  isPromo?: boolean;
  isSale?: boolean;
  isHit?: boolean;
}

// Product in Cart types
export interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  quantity: number;
  totalPrice: number;
  icon?: string;
}

// User Order History types
export interface OrderHistory {
  id: string;
  userId: string;
  status: string;
  totalAmount: number;
  items: [
    {
      id: string;
      name: string;
      price: number;
      quantity: number;
      thumbnailPath: string;
    },
  ];
  orderDate: Date;
}

// Product Menu types
export interface Category {
  id: string;
  slug: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  catSlug: string;
  slug: string;
  name: string;
}
