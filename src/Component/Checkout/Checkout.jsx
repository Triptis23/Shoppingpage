import React from 'react'
import './Checkout.css'
const Checkout = () => {
  return (
    <div className='main'>
      <div className="col1">
        <div className="detail">
          <h3>Delivery Detail</h3>
          <form className='form'>
            <div className="field">
              <label>Your name</label>
              <input type="text" placeholder="Bonnie Green" />
            </div>
            <div className="field">
              <label>Your email*</label>
              <input type="email" placeholder="name@flowbite.com" />
            </div>
            <div className="field">
              <label>Country*</label>
              <select>
                <option>United States</option>
                <option>India</option>
                <option>Canada</option>
              </select>
            </div>
            <div className="field">
              <label>City*</label>
              <select>
                <option>San Francisco</option>
                <option>New York</option>
                <option>Delhi</option>
              </select>
            </div>
            <div className="field">
              <label>Phone Number*</label>
              <div className="phoneRow">
                <select className="countryCode">
                  <option>+1</option>
                  <option>+91</option>
                </select>
                <input
                  type="text"
                  className="phoneInput"
                  placeholder="123-456-7890"
                />
              </div>
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" placeholder="name@flowbite.com" />
            </div>
            <div className="field">
              <label>Company name</label>
              <input type="text" placeholder="Flowbite LLC" />
            </div>
            <div className="field">
              <label>VAT number</label>
              <input type="text" placeholder="DE42313253" />
            </div>
            <button className="addButton">+ Add new address</button>
          </form>
        </div>
        <div className="lower">
          <div className="uppercard">
            <h3>Payment Method</h3>
            <div className="cards">
              <div className='card'>
               <div className="line">
                 <input type="radio" name="payment" checked />
                <strong>Credit Card</strong>
               </div>
                <span>Pay with your credit card</span>
                <div className="anc"> <a href="#">Delete</a>
                <a href="#">Edit</a>
                </div>
              </div>

              <div className='card'>
               <div className="line"> 
                <input type="radio" name="payment" />
                <strong>Payment on delivery</strong></div>
                <span>+ $15 payment processing fee</span>
                <div className="anc"> 
                  <a href="#">Delete</a>
                <a href="#">Edit</a>
                </div>
              </div>

              <div className='card'>
                <div className="line"> <input type="radio" name="payment" />
                <strong>Paypal account</strong></div>
                <span>Connect to your account</span>
                 <div className="anc"> 
                  <a href="#">Delete</a>
                <a href="#">Edit</a>
                </div>
              </div>
            </div>
          </div>
          <div className="lowercard">
            <h3>Delivery Methods</h3>
            <div className="cards">
              <div className='card'>
              <div className="line">    
              <input type="radio" name="delivery" checked />
              <strong>$15 - DHL Fast Delivery</strong></div>
              <span>Get it by Tomorrow</span>
            </div>

            <div className='card'>
              <div className="line"> 
                <input type="radio" name="delivery" />
              <strong>Free Delivery - FedEx</strong></div>
              <span>Get it by Friday, 13 Dec 2023</span>
            </div>

            <div className='card'>
              <div className="line">
                 <input type="radio" name="delivery" />
              <strong>$49 - Express Delivery</strong></div>
              <span>Get it today</span>
            </div>
            </div>
            

            <div className="foot">
              <label>Enter a gift card, voucher or promotional code</label>
           <div className="apply">
             <input type="text" />
            <button>Apply</button>
           </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col2">
        <div className="sider">
          <div className="elements">
            <p className="naming">Subtotal</p>
            <p className="value">$8090.56</p>
          </div>
          <div className="elements">
            <p className="naming">Savings</p>
            <p className="value1">0</p>
          </div>
          <div className="elements">
            <p className="naming">Store Pickup</p>
            <p className="value">$80</p>
          </div>
          <div className="elements">
            <p className="naming">Tax</p>
            <p className="value">$809</p>
          </div>
          <div className="elements">
            <p className="total">Total</p>
            <p className="total">$8090.56</p>
          </div>
          <button className="checkoutButton">Proceed to Payment</button>
          <p>one or more item in your cart  require an account<a className='sign' href="#">Sign in or create an account now</a></p>
        </div>
      </div>
    </div>
  )
}

export default Checkout
