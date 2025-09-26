import React from 'react';
import "./Footer.css";
import logo from "../assets/applelogo.png";

const Footer = () => {
  return (
    <footer className='footer'>
      {/* Logo + title */}
      <div className='footer-brand'>
        <img src={logo} alt='Apple Logo' />
        <p>Apple Store Online</p>
      </div>

      {/* Columns */}
      <div className='footer-columns'>
        <div className='footer-column'>
          <p>Shop and Learn</p>
          <ul>
            <li>Store</li>
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
            <li>AirPods</li>
            <li>TV & Home</li>
            <li>AirTag</li>
            <li>Accessories</li>
            <li>Gift Cards</li>
          </ul>
        </div>

        <div className='footer-column'>
          <p>Apple Wallet</p>
          <ul>
            <li>Wallet</li>
          </ul>
        </div>

        <div className='footer-column'>
          <p>Account</p>
          <ul>
            <li>Manage Your Apple Account</li>
            <li>Apple Store Account</li>
            <li>iCloud.com</li>
          </ul>
        </div>

        <div className='footer-column'>
          <p>Entertainment</p>
          <ul>
            <li>Apple One</li>
            <li>Apple TV+</li>
            <li>Apple Music</li>
            <li>Apple Arcade</li>
            <li>Apple Podcasts</li>
            <li>Apple Books</li>
            <li>App Store</li>
          </ul>
        </div>

        <div className='footer-column'>
          <p>Apple Store</p>
          <ul>
            <li>Find a store</li>
            <li>Genius Bar</li>
            <li>Today at Apple</li>
            <li>Apple Camp</li>
            <li>Financing</li>
            <li>Order Status</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
