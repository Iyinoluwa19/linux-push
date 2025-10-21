import { Link } from "react-router-dom";
import "../Styles/Navbar.css";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    document.body.style.overflow = isOpen ? 'auto' : 'hidden';
  };
    
  return (
    <header className="navbar">
      <h1 className="blog-title">IYINS BLOG</h1>
      
      <div className="hamburger" onClick={toggleMenu}>
        <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        <span className={`bar ${isOpen ? 'open' : ''}`}></span>
      </div>

      <nav className={`links ${isOpen ? 'active' : ''}`}>
        <Link to="/" className="link-1" onClick={toggleMenu}>Home</Link>
        <Link to="/aboutus" className="link-2" onClick={toggleMenu}>About us</Link>
        <Link to="/bloglists" className="link-3" onClick={toggleMenu}>Blogs</Link>
        <Link to="/contact" className="link-4" onClick={toggleMenu}>Contact Us</Link>
      </nav>
    </header>
  );
};

export default Navbar;