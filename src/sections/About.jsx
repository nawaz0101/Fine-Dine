import './About.css'

export default function About() {
  return (
    <section className="about section">
      <div className="container about-content">

        {/* Left - Image */}
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
            alt="restaurant"
          />
        </div>

        {/* Right - Text */}
        <div className="about-text">
          <h2>
            Crafted with Passion, <br /> Served with Elegance
          </h2>

          <div className="divider"></div>

          <p>
            Our chefs blend tradition with innovation, creating dishes that are
            both timeless and unforgettable. Every ingredient is carefully
            selected to deliver an extraordinary dining experience.
          </p>

          <button className="about-btn">Discover Our Story</button>
        </div>

      </div>
    </section>
  )
}