import React from 'react'
import "./Storecard.css";
import storecardimg1 from "../assets/storecard.png";
import airpodsimg from "../assets/airpods.png";

const Storecard = () => {
  return (
    <div className='container'>
        <header>
            <h1 className='header-subtitle'>
                <span>
                    The Apple Store difference.
                </span>
                 More reasons to celebrate with us.
            </h1>
        </header>

        <div className='products'>
            <div className='product'>
                <h2 className='product-title'>
                    Festive Offer
                </h2>
                <p className='product-tagline'>
                    Get your festive gifts with up to ₹10000.00 instant cashback.
                </p>
                <p className='product-emi'>
                    Plus upto 12 months no cost emi  
                </p>
                <img src={storecardimg1} alt='store-card-image'/>
            </div>

            <div className='product'>
                <h2 className='product-title'>
                    Festive Offer
                </h2>
                <p className='product-tagline'>
                    Get your festive gifts with up to ₹10000.00 instant cashback.
                </p>
                <p className='product-emi'>
                    Plus upto 12 months no cost emi  
                </p>
                <img src={airpodsimg} alt='aairpodsimage'/>
            </div>

            <div className='product'>
                <h2 className='product-card'>
                    <span>Online Trade-in Exchange Your get SmartPhone</span> and get the credit towards a new Online
                    
                </h2>

                <div className='co-child'>
                    <h2 className='product-card'>
                        <span>Online Trade-in Exchange Your get SmartPhone</span> and get the credit towards a new Online
                       
                    </h2>
                </div>
            </div>

            <div className='product'>
                <h2 className='product-card'>
                    <span>Online Trade-in Exchange Your get SmartPhone</span> and get the credit towards a new Online

                </h2>

                <div className='co-child'>
                    <h2 className='product-card'>
                        <span>Online Trade-in Exchange Your get SmartPhone</span> and get the credit towards a new Online
                       </h2>
                </div>
            </div>
<div className='product'>
                <h2 className='product-card'>
                    <span>Online Trade-in Exchange Your get SmartPhone</span> and get the credit towards a new Online

                </h2>

                <div className='co-child'>
                    <h2 className='product-card'>
                        <span>Online Trade-in Exchange Your get SmartPhone</span> and get the credit towards a new Online
                       </h2>
                </div>
            </div>

           
        </div>
    </div>
  )
}

export default Storecard
