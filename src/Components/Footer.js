import { CiTwitter } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { CiInstagram } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";

import { PiLineVerticalLight } from "react-icons/pi";
import { Link } from "react-router-dom";
import "../Styles/Footer.css";
const Footer = () => {

  const handleclick = () => {
    alert("Thanks for subscribing, we will keep you updated!");
  }
    return ( 
        <footer className="footer">
          
          <div className="footer-header">

          <div className="footer-title">
            <h1>IYINS BLOGS</h1>
            <p className="footer-subheader">Discover thought-provoking articles about technology, design, and innovation from industry experts and passionate creators.</p>
          </div>        
                  
        <form className="form">
          <span className="title">Subscribe to our newsletter.</span>
          <p className  ="description">Stay updated with the latest articles and exclusive content.</p>
        <div>
          <input placeholder="Enter your email" type="email" name="email" id="email-address"/>
           <button type="submit" onClick={handleclick}>Subscribe</button>
        </div>
        </form>

        </div>
      
                <div className="footer-nav">

                  <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/aboutus">About</Link>
                    <Link to="/bloglists">Blogs</Link>
                    <Link to="/contact">Contact Us</Link>
                 </div>
                 
                  <div className="footer-social">
                    <h3>Follow Us</h3>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><CiFacebook /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><CiTwitter /></a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><CiInstagram /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><CiLinkedin /></a>
                  </div>

                  <div className="footer-contact-us">
                    <h3>Contact us</h3>
                    <p>Email: idowuiyin@gmail.com</p>
                    <p>Phone: +234 903 123 4567</p>
                    <p>Address: 123 Tech Street, Innovation City, Country</p>
                  </div>

                   </div>
                  <div className="footer-end">
                  <div className="footer-copy">
                    © 2025 IYINS BLOG. All rights reserved.
                  </div>

                  <div className="privacy">
                    <Link to="/" >Privacy Policy</Link><PiLineVerticalLight className="line"/>
                    <Link to="/" >Terms of Service</Link><PiLineVerticalLight className="line"/>
                    <Link to="/" >Cookie Policy</Link>
                  </div>

                  </div>

                   
                </footer>
     );
}
 
export default Footer;