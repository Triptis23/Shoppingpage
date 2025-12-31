import React from 'react'

const Checkout = () => {
  return (
    <div className='main'>
      <div className="con1">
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
    </div>
  )
}

export default Checkout
