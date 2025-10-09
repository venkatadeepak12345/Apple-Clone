import React from 'react'
import "./Diwail.css";
import cardsimg from "../assets/iphone-card-50-diwali-specialist-card-202509.jpg";
import mobileimg from "../assets/obileimage.jpg";
import specialist from "../assets/personalsetup.jpg"
import Content from '../../Content/Content';
const Diwail = () => {
  return (
    <div className='diwail'>
        <div className='diwail-header'>
            <h2>
                The Apple experience. The gift that never stops giving of sale.
            </h2>
        </div>
        <div className='containers'>
            <div className='product-background-image'>
                <h2>
                    Today At Apple
                </h2>
                <h3>
                    Capture the magic of Diwali on iPhone in a free photography Workshop.
                </h3>

            </div>
            <div className='product-image'>
                <p>
                    Apple Specialist
                </p>
                <h2>
                    Shop For Gifts one-to-one with a Specialist.Online in a store
                </h2>
                <img src={cardsimg} alt=''/>
            </div>
            <div className='product-image'>
                <p>
                    Apple Store
                </p>
                <h2>
                    Let them know it’s on the way.
                </h2>
                <p>
                    Send a digital gift message that’s easy to schedule, fun to give and fun to get.

                </p>
                <img src={mobileimg} alt=''/>
            </div>
            <div className='product-image'>
                <p>
                    PERSONAL SETUP
                </p>
                <h2>
                    Set Up Of Your Device With new Specialist
                </h2>
                <p>
                    Let us guide you through data transfer, the latest features and more, in an online, one-to-one session
                </p>
                <img src={specialist} alt=''/>
            </div>
            
        </div>
    <Content/>
    </div>
  )
}

export default Diwail
