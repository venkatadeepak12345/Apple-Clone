import React from 'react'
import "./Iphone17.css";
import bannerimg from "../assets/iphone-17-pro-model-unselect-gallery-1-202509.webp";
import { useNavigate } from 'react-router-dom';
const Iphone17 = () => {
      const navigate=useNavigate();
        const gotoIphone17pro=()=>{
            navigate("/Iphone17");
        }
  return (
    <div className='container'>
        <header>
            <h3 className='Iphone17-new'>
                New
            </h3>
        </header>
        <div className='product-info'>
            <div className='product-heading'>
                <h2 className='product-name'>
                    Buy iPhone 17 Pro
                </h2>
                <p className='Iphone-price'>
                    From ₹10825.00/mo. with instant cashback Footnote ∆ and No Cost EMI Footnote ± or ₹134900.00 Footnote ‡

                </p>

            </div>
            <div className='Iphone-image'>
                <img src={bannerimg} alt='Iphone-gallery'/>
            </div>
        </div>
      
    </div>
  )
}

export default Iphone17
