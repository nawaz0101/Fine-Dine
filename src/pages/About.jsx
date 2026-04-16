import React from "react";
import "./about.css";

const AboutPage = () => {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="overlay">
          <h1>Our Story</h1>
          <p>Where culinary artistry meets timeless elegance</p>
        </div>
      </section>

      {/* STORY */}
      <section className="about-story">
        <div className="container">
          <h2>Fine Dining, Redefined</h2>
          <p>
            At Hotel Fine-Dine, we believe dining is more than a meal — it is an
            experience. From the moment you walk in, every detail is crafted to
            create a sense of warmth, luxury, and unforgettable taste.
          </p>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="grid">
          <div>
            <h3>Authenticity</h3>
            <p>Every dish tells a story rooted in tradition and passion.</p>
          </div>
          <div>
            <h3>Elegance</h3>
            <p>We design every space to reflect sophistication and calm.</p>
          </div>
          <div>
            <h3>Excellence</h3>
            <p>From ingredients to service, we pursue perfection.</p>
          </div>
        </div>
      </section>

      {/* CHEF */}
      <section className="about-chef">
        <div className="chef-container">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Chef"
          />
          <div className="chef-text">
            <h2>Meet Our Chef</h2>
            <p>
              Our master chefs blend global techniques with local flavors,
              delivering dishes that are both innovative and soulful.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="about-gallery">
        <div className="gallery-row">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de" />
          <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330" />
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4" />
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5" />
        </div>
      </section>

      {/* WHY US */}
      <section className="about-why">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div>Luxury Ambience</div>
          <div>Curated Menu</div>
          <div>Expert Chefs</div>
          <div>Premium Service</div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="about-closing">
        <p>
          “An experience designed for those who appreciate the finer things in life.”
        </p>
      </section>

    </div>
  );
};

export default AboutPage;