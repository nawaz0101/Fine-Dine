
import './hero.css';
import heroVideo from '../assets/foodv.mp4';

export default function Hero() {
  return (
    <section className="hero">
      
      {/* Background Video */}
      <video
        className="hero-video"
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1 className="fade-up delay-1">
          A Taste of <br /> True Elegance
        </h1>

        <p className="fade-up delay-2">
          Experience fine dining like never before, crafted with passion and precision.
        </p>

        <button className="hero-btn fade-up delay-3">
          Reserve Your Table
        </button>
      </div>

    </section>
  )
}