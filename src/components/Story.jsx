import React from "react";
import "./story.css";

const SignatureStory = () => {
  return (
    <section className="story-section">
      <div className="story-container">

        {/* Left Image */}
        <div className="story-image">
          <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Chef preparing gourmet dish" />
        </div>

        {/* Right Content */}
        <div className="story-content">
          <h2>Our Signature Story</h2>

          <p className="highlight">
            A journey of taste, crafted with passion and timeless elegance.
          </p>

          <p>
            At Fine-Dine, every dish is more than just food — it’s an
            experience curated with precision, inspired by global flavors,
            and perfected through years of culinary artistry.
          </p>

          <p>
            From handpicked ingredients to luxurious ambiance,
            we believe in creating moments that linger beyond the last bite.
          </p>

          <button className="story-btn">Discover More</button>
        </div>

      </div>
    </section>
  );
};

export default SignatureStory;