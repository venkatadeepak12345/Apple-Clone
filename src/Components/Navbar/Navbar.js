import "./Navbar.css";
import logopng from "../assets/applelogo.png";
import searchimg from "../assets/svg-search.gif";
import cartimg from "../assets/cart.webp";
import iphone17pro from "../assets/Iphone17pro.jpg"
import { NavLink } from "react-router-dom";
import MainContent from "../MainContent/MainContent";
import Storecard from "../Storecard/Storecard";
import { Slide } from "react-slideshow-image";
import CardLayout from "../Storecard/Storecard";
import Accesories from "../Accesories/Accesories";
import Loud from "../../Loud/Loud";
import Diwail from "../Diwail/Diwail";
import Content from "../../Content/Content";

const Navbar = () => {
  return (
    <>
 <nav className="navbar">
      <div className="navbar-logo">
        <img src={logopng} alt="Apple Logo" className="apple-logo" />
      </div>
      <ul className="navbar-menu">
        <li><NavLink to="/store">Store</NavLink></li>
        <li><NavLink to="/mac">Mac</NavLink></li>
        <li><NavLink to="/ipad">iPad</NavLink></li>
        <li><NavLink to="/iphone">iPhone</NavLink></li>
        <li><NavLink to="/watch">Watch</NavLink></li>
        <li><NavLink to="/airpods">AirPods</NavLink></li>
        <li><NavLink to="/tv-home">TV & Home</NavLink></li>
        <li><NavLink to="/entertainment">Entertainment</NavLink></li>
        <li><NavLink to="/accessories">Accessories</NavLink></li>
        <li><NavLink to="/support">Support</NavLink></li>
      </ul>
      <div className="navbar-icons">
        <img src={searchimg} alt="Search" className="icon search-icon" />
        <img src={cartimg} alt="Cart" className="icon cart-icon" />
      </div>
    
     
      </nav>
    <MainContent/>
    <Storecard/>
<Accesories/>
<Loud/>
<Diwail/>



    </>
   
     
      
  );
};
export default Navbar;