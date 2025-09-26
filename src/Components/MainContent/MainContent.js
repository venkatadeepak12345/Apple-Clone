import React from 'react';
import "./MainContent.css";
import iphone17pro from "../assets/Iphone17pro.jpg";
import iphoneair from "../assets/Iphoneair.jpg";
import iphone17 from "../assets/Iphone17.jpg";
import { useNavigate } from 'react-router-dom';
import Iphone17 from '../IPhone17/Iphone17';
const MainContent = () => {
    const navigate=useNavigate();
    const gotoIphone17pro=()=>{
        navigate("/Iphone17");
    }
    return(
    <div className="container">
      <header>
        <h1 className="header-subtitle">
          <span>The Latest</span> Discover what's fresh and festive.
        </h1>
      </header>

      <div className="products">
        <div className="product">
          <h2 className="product-name">iPhone 17 Pro</h2>
          <p className="product-tagline">All out Pro.</p>
          <p className="product-price">
            From <span className="price-amount">₹134900.00</span>
            <sup className="asterisk">*</sup>
          </p>
          <img onClick={gotoIphone17pro} src={iphone17pro} alt="iPhone 17 Pro" />
        </div>

        <div className="product">
          <h2 className="product-name">iPhone Air</h2>
          <p className="product-tagline">The thinnest iPhone ever.</p>
          <p className="product-price">
            From <span className="price-amount">₹119900.00</span>
            <sup className="asterisk">*</sup>
          </p>
          <img src={iphoneair} alt='Iphone-air'/>
        </div>

        <div className="product">
          <h2 className="product-name">iPhone 17</h2>
          <p className="product-tagline">Magichromatic.</p>
          <p className="product-price">
            From <span className="price-amount">₹82900.00</span>
            <sup className="asterisk">*</sup>
          </p>
          <img src={iphone17} alt='Iphone-17'/>
        </div>
      </div>
   
    </div>

    )
};

export default MainContent;
