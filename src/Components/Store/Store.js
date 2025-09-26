import React from 'react'
import "./Store.css";
const Store = () => {
  return (
    <div className='store'>
        <div className='store-left'>
            <p>Store</p>
            <p className='store-left-content'>
                Shop the latest Mac And Iphone And Ipad Apple Watch and Accessories
            </p>
        </div>
        <div className='store-middle'>
          <h6>Quick Links</h6>
          <ul>
            <li>Find A Store</li>
            <li>OrderStatus</li>
            <li>Ways To Buy</li>
            <li>Personal SetUp</li>
            <li>College Student Offer</li>
          </ul>
        </div>
        <div className='store-right'>
            <h6>Shop Special Stores</h6>
            <ul>
                <li>Education</li>
                <li>Business</li>
            </ul>
        </div>
      
    </div>
  )
}

export default Store
