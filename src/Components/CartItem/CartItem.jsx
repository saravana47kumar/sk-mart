import React, { useContext } from 'react'
import './CartItem.css'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from '../assets/all_product/cross.jpg'

const CartItem = () => {

  const { all_product, cartItems, removeFromCart, getTotalCartAmount } = useContext(ShopContext)

  return (
    <div className="cart-items">
      <h1>Your Shopping Cart</h1>

      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product.map((product) => {
        if (cartItems[product.id] > 0) {
          return (
            <div key={product.id}>
              <div className="cartitems-format">
                <img src={product.image} alt="" className="carticon-product-icon" />
                <p>{product.name}</p>
                <p>${product.new_price}</p>
                <p>{cartItems[product.id]}</p>
                <p>${product.new_price * cartItems[product.id]}</p>
                <img
                  src={remove_icon}
                  className="cartitems-remove-icon"
                  onClick={() => removeFromCart(product.id)}
                  alt="remove"
                />
              </div>
              <hr />
            </div>
          )
        }
        return null;
      })}

      {/* Cart Summary */}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>$10</p>
            </div>
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${getTotalCartAmount() + 10}</h3>
            </div>
          </div>
          <button className="checkout-btn">PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  )
}

export default CartItem
