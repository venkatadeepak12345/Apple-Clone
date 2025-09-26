import React from 'react'
import "./Loud.css";
import appleimg from "../Components/assets/applemusic.jpg";
import airpods from "../Components/assets/airpodsimage.jpg";
import airpod4 from "../Components/assets/airpods4.jpg"
const Loud = () => {
  return (
    <div className='Loud'>
        <div className='Loud-header'>
            <h2>
                <span>
                    Loud and clear. The sounds of the season.
                </span>
            </h2>

        </div>
        <div className='Loud-products'>
            <div className='Loud-product'>
                <h2>
                    Get Three Months Of Apple Music Free here
                </h2>
                <p>
                    Included with the purchase of selected Apple devices.Footnote⁺
                </p>
                <img src={appleimg} alt='apple-img'/>
            </div>
            <div className='Loud-product'>
                <img src={airpods} alt='air-pods-image'/>
                <h2>
                    AirPods 3 Pro
                </h2>
              <p>
                MRP ₹25900.00 (Incl. of all taxes)
              </p>

            </div>
            <div className='Loud-product'>
                <img src={airpod4} alt=''/>
               <h2>
                AirPods 4 Pro Cancellation Noise
               </h2>
               <p>
                MRP ₹17900.00 (Incl. of all taxes)
               </p>
            </div>
        </div>
      
    </div>
  )
}

export default Loud
