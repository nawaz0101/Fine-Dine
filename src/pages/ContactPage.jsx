// ContactPage.jsx
import React from "react";
import "./contactpage.css";

const ContactPage = () => {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We would love to hear from you</p>
      </section>

      <div className="contact-container">
        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send a Message</h2>
          <form>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="tel" placeholder="Phone Number" />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p><strong>Email:</strong> contact@hotelfinedine.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Location:</strong> Bangalore, India</p>

          <div className="map-container">
            <iframe
              src="https://www.google.com/maps?q=Bangalore&output=embed"
              loading="lazy"
              title="map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;