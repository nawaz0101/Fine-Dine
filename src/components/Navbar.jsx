import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="container nav-content">
       <div className="logo">
  <img src="https://png.pngtree.com/png-clipart/20200727/original/pngtree-restaurant-logo-design-vector-template-png-image_5441058.jpg" alt="Hotel Fine-Dine Logo" />
  <span>Hotel Fine-Dine</span>
</div>

        {/* Hamburger */}
        <div 
          className={`hamburger ${menuOpen ? "active" : ""}`} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Nav Links */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a onClick={()=>navigate("/")}>Home</a>
          <a onClick={()=>navigate("/menu")}>Menu</a>
          <a onClick={()=>navigate("/about")}>About</a>
          <a  onClick={()=>navigate("/testimonials")}>Testimonials</a>
          <a onClick={()=>navigate("/contact")}>Contact</a>
          <a className="reserve-btn" onClick={()=>navigate("/reserve")}>Reserve</a>
        </div>
      </div>
    </nav>
  );
}