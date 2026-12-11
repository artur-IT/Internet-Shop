import React, { createContext, useContext, useReducer } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } };

const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'ADD_ITEM':
      return [...state, action.payload];
    case 'REMOVE_ITEM':
      return state.filter(item => item.id !== action.payload);
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
    default:
      return state;
  }
};



const CartContext = createContext<{
  cart: CartItem[];
  dispatch: React.Dispatch<CartAction>;
  cartCounter: () => void
}>({ cart: [], dispatch: () => null, cartCounter: () => null });

export const useCart = () => useContext(CartContext);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const test = [{
    id: 1,
    name: "jan",
    price: 45,
    quantity: 2
  }, {
    id: 1,
    name: "jan",
    price: 45,
    quantity: 2
  }]
  const [cart, dispatch] = useReducer(cartReducer, test);
  const cartCounter = () => cart.length


  return (
    <CartContext.Provider value={{ cart, dispatch, cartCounter }}>
      {children}
    </CartContext.Provider>
  );
};

