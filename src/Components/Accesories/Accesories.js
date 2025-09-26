import React from 'react'
import "./Accesories.css";
import matchimg from "../assets/match.jpg";
import cardimg from "../assets/17pro.jpg";
import cartimg from "../assets/Max.jpg";
const Accesories = () => {
  return (
    <div className='accesories'>
        <div className='accesories-header'>
            <h2>
                <span>
                    Accessories.
                </span>
                 Perfectly paired gifts.
            </h2>
        </div>
        <div className='accesories-products'>
            <div className='accesories-product'>
                <h2>
                    Find the Perfect Match For Your device
                </h2>
                <p>
                     The accessories you love. In a new mix of colours and textures.
                </p>
                <img src={matchimg} alt='match-image'/>

            </div>
            <div className='accesories-product'>
                <img src={cardimg} alt=''/>
                <h2>
                    Iphone 17 pro Max TechWoven case with MegaSafe-orange
                </h2>
                <p>
                    MRP ₹59000.00 (Incl. of all taxes)
                </p>

            </div>
            <div className='accesories-product'>
                <img src={cartimg} alt=''/>
                <h2>
                    Iphone 17 pro Max TechWoven case with MegaSafe-black
                </h2>
                <p>
                      MRP ₹49000.00 (Incl. of all taxes)
                </p>
            </div>
        </div>
      
    </div>
  )
}

export default Accesories
