import React, { useContext } from 'react';
import { ShopContext } from '../../Context/shop-context';

export default function Products ({ product }) {
  const { cartItems, addToCart } = useContext(ShopContext); // functions being passed down using the useContext state
  const cartItemAmount = cartItems[product.id] || 0;

  console.log(cartItems)

  return (
    <div className='product'>
        <img src={product.productImage} alt={product.productName}/>
        <div className='description'>
            <p><b>{product.productName}</b></p>
            <p><b>${product.price}</b></p>
        </div>
        <button className='addToCartBttn' onClick={() => addToCart(product.id)}> 
          Add to Cart {cartItemAmount > 0 && <>({cartItemAmount})</>} </button>
    </div> // only displays if the cart item is greater than zero
  )
}
//we have to specify product.id since we are not doing destructring 
 //the only time we do prop destructuring is if we are dealing with an array, but in this case we are passing down an object
//what are some of the other way that we can show the number of items that are in the cart