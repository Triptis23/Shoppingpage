import React from 'react'
import "./cart.css";

const Cart = () => {
  return (
    <div className="main">
       <div className="cart">
           <div className="nav"> 
            <h1> Shopping Cart</h1>
           <span>3 Item</span></div> 
            <div className="prodetail">
              <div>Product Details</div>
      <div>Quantity</div>
      <div>Total</div>
            </div>

            <div className="cart-item">
              <div className="product">
                      <img src="/images/per1.jpeg" alt="image"/>
                <div className="pro-info">
                    <h3>Rose Petals Divine</h3>
                    <p>Perfumes</p>
                    <div className="price">$120.00</div>
                </div>
              </div>
              <div className="qty">
        <button>-</button>
        <span>1</span>
        <button>+</button>
      </div>
      <div className="item-total">$120.00</div>
            </div>
            <div className="cart-item">
              <div className="product">
                      <img src="/images/per3.jpg" alt="image"/>
                <div className="pro-info">
                    <h3>Rose Petals Divine</h3>
                    <p>Perfumes</p>
                    <div className="price">$120.00</div>
                </div>
              </div>
              <div className="qty">
        <button>-</button>
        <span>1</span>
        <button>+</button>
      </div>
      <div className="item-total">$120.00</div>
            </div>
            <div className="cart-item">
              <div className="product">
                      <img src="/images/per2.jpeg" alt="image"/>
                <div className="pro-info">
                    <h3>Rose Petals Divine</h3>
                    <p>Perfumes</p>
                    <div className="price">$120.00</div>
                </div>
              </div>
              <div className="qty">
        <button>-</button>
        <span>1</span>
        <button>+</button>
      </div>
      <div className="item-total">$120.00</div>
            </div>
              <a href="#" className="coupon-link">Add Coupon Code →</a>
        </div>
        <div className="summary">
           <h1>Order Summary</h1>
           <div className="summary-row">
             <span>3 Items</span>
             <strong>$480.00</strong>
           </div>
             <label className='label'>Shipping</label>
            <select className="select">
            <option>Second Delivery — $5.00</option>
            </select>
            <label className='label'>Promo Code</label>
            <select className="select">
            <option>XXXX XXXX XXXX</option>
            </select>
            
            <button className="apply-btn">Apply</button>
            <div className="summary-total">
            <span>3 Items</span>
           <span>$485.00</span>
           </div>
           <a href='/checkout' className="checkout">Checkout</a>
        </div>
    </div>
       
  )
}

export default Cart
