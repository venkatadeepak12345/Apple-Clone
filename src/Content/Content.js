import React from 'react'
import "./Content.css";
import ipadimg from "../Components/assets/IPAD.jpg"
import Footer from '../Components/Footer/Footer';
const Content = () => {
  return (
    <div className='content'>
        <div className='product-header'>
<header>
 <h1>
  <span>Special Stores.</span> Exclusive savings for students and educators.
 </h1>
</header>
        </div>
        <div className='product-content'>
            <p>
                Education
            </p>
            <h2>
                BUY A NEW MAC OR IPAD WITH EDUCATION SAVINGS
            </h2>
            <img src={ipadimg} alt=''/>
        </div>
<Footer/>
    </div>
  )
}

export default Content
