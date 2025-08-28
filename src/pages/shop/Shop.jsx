import React from 'react'
import { PRODUCT_LIST as PRODUCTS } from '../../Products'; //we are importing it is as an object
import Products from './Products';
import './shop.css';

export const Shop = () => {
  return (
    <div className='shop'>
      <div className='shopTitle'>
        <h1>enjoy</h1>
      </div>
      <div className='products'>
        {PRODUCTS.map((product) => (
          <Products 
          key={product.id} 
          product={product} 
          />
        ))}
      </div>
    </div>
  )
}

