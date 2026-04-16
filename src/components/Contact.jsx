import React from "react";
import "./contact.css";

const ContactSection = () => {
  return (
    <>
     

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-brand">
            <h2>Fine-Dine</h2>
            <p>Experience luxury dining like never before.</p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <p>Home</p>
            <p>Menu</p>
            <p>About</p>
            <p>Contact</p>
          </div>

          <div className="footer-social">
            <h4>Follow</h4>
            <p>Instagram</p>
            <p>Facebook</p>
            <p>Twitter</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Fine-Dine. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default ContactSection;