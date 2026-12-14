import React, { createContext, useContext, useEffect, useReducer } from 'react';
import type { CartItem } from '../../src/types'

interface CartContextType {
  myCart: CartItem[];
  dispatch: React.Dispatch<CartAction>;
  cartCounter: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } };

const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'ADD_ITEM':
      return [...state, action.payload];
    case 'REMOVE_ITEM':
      return state.filter(item => item.productId !== action.payload);
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.productId === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
    default:

      return state;
  }
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const loadCartFromLocalStorage = () => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        return JSON.parse(savedCart);
      } else {
        fetch('http://localhost:3001/api/cart')
          .then((res) => {
            if (!res.ok) throw new Error("Cart is empty");
            return res.json();
          })
          .then(data => {
            localStorage.setItem('cart', JSON.stringify(data));
            return data
          })
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
    }
  };

  const [myCart, dispatch] = useReducer(cartReducer, loadCartFromLocalStorage());
  let cartCounter = myCart?.length

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(myCart));
  }, [myCart]);

  return (
    <CartContext.Provider value={{ myCart, dispatch, cartCounter }}>
      {children}
    </CartContext.Provider>
  );
};

