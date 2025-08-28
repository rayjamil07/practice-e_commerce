import React, { createContext, useState } from 'react';
import { PRODUCT_LIST } from '../Products';

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};

  for (let i = 1; i < PRODUCT_LIST.length +1; i++) {
    cart[i] = 0;
  }
  return cart;
} // creates an empty array by looping though our cart

export const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItems((prevCart) => ({
      ...prevCart,
      [itemId]: prevCart[itemId] + 1
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevCart) => ({
      ...prevCart,
      [itemId]: prevCart[itemId] - 1
    }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = PRODUCT_LIST.find((product) => product.id === Number(item));
        totalAmount += cartItems[item] * itemInfo.price
      }
    }
    return totalAmount
  }

  // const updateCartItemAmount = (newAmount, itemId) => {
  //   setCartItems((prevCart) => ({...prevCart,
  //     [itemId]: newAmount
  //   }))
  // }

  const contextValue = { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    getTotalCartAmount };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

