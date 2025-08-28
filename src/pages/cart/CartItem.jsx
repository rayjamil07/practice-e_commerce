import React, { useContext } from 'react';
import { ShopContext } from '../../Context/shop-context';

export const CartItem = ({product}) => {
    const {cartItems, addToCart, removeFromCart } = useContext(ShopContext);

  return (
    <div className='cartItem'>
        <img src={product.productImage} alt={product.productName}/>
        <div className='description'>
            <p><b>{product.productName}</b></p>
            <p>${product.price}</p>
            <div className='countHandler'>
                <button onClick={() => removeFromCart(product.id)}> - </button>
                <input value={cartItems[product.id]}/>
                <button onClick={() => addToCart(product.id)}> + </button>
            </div>
        </div>
        
    </div>
  )
}
