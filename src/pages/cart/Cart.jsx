import React, { useContext } from 'react'
import { PRODUCT_LIST } from '../../Products'
import { ShopContext } from '../../Context/shop-context';
import { CartItem } from './CartItem';
import './Cart.css';
import { useNavigate } from 'react-router-dom';

export const Cart = () => {
  const {cartItems, getTotalCartAmount} = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();
  const navigate = useNavigate()

  return (
    <div className='cart'>
      <div>
        <h1> Your Cart Items </h1>
      </div>
      <div className='cartItems'>
        {PRODUCT_LIST.map((product) => {
            if (cartItems[product.id] !== 0 ) {
              return <CartItem product={product}/>
            }
        })}
      </div>

    {totalAmount > 0 ? 
      (
        <div className='checkout'>
          <p>Subtotal: ${totalAmount} </p>
          <button onClick={() => navigate('/')}>Continue Shopping</button>
          <button>Checkout</button>
        </div>
      ) : (
        <h4>Nothing in the Cart</h4>
      )
    }
    
    </div>
  );
}

