import React from "react";
import "./testimonials.css";

const testimonials = [
  {
    name: "Aarav Mehta",
    text: "An unforgettable fine-dining experience. The ambience and flavors were simply exceptional.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Peter Park",
    text: "The attention to detail is unmatched. Every dish felt like a piece of art.",
    image: "https://images.unsplash.com/photo-1615109398623-88346a601842?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww"
  },
  {
    name: "Rahul Sharma",
    text: "Perfect place for family dinners. Elegant, calm, and truly premium.",
    image: "https://randomuser.me/api/portraits/men/65.jpg"
  },
  {
    name: "Emily Davis",
    text: "Loved the atmosphere and service. Highly recommend for special occasions.",
    image: "https://images.unsplash.com/photo-1581382575275-97901c2635b7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFufGVufDB8fDB8fHww"
  },
  {
  name: "Daniel Brooks",
  text: "A refined dining journey from start to finish. The presentation and flavors were flawless.",
  image: "https://randomuser.me/api/portraits/men/11.jpg"
},
{
  name: "Arjun Verma",
  text: "The ambience sets the tone for elegance. Every detail feels thoughtfully curated.",
  image: "https://randomuser.me/api/portraits/men/21.jpg"
},
{
  name: "Michael Carter",
  text: "Exceptional service and world-class cuisine. Truly a five-star experience.",
  image: "https://randomuser.me/api/portraits/men/34.jpg"
},
{
  name: "Rohan Kapoor",
  text: "A perfect blend of sophistication and warmth. Ideal for business dinners.",
  image: "https://randomuser.me/api/portraits/men/45.jpg"
},
{
  name: "James Anderson",
  text: "Every visit feels exclusive. The quality and consistency are remarkable.",
  image: "https://randomuser.me/api/portraits/men/52.jpg"
},
{
  name: "Vikram Singh",
  text: "The chef’s creativity shines through every dish. Absolutely unforgettable.",
  image: "https://randomuser.me/api/portraits/men/60.jpg"
},
{
  name: "Ethan Miller",
  text: "A sophisticated atmosphere paired with exquisite flavors — simply outstanding.",
  image: "https://randomuser.me/api/portraits/men/73.jpg"
},
{
  name: "Kabir Malhotra",
  text: "From appetizers to desserts, everything exceeded expectations.",
  image: "https://randomuser.me/api/portraits/men/80.jpg"
},
{
  name: "Christopher Lee",
  text: "A premium dining destination that never disappoints.",
  image: "https://randomuser.me/api/portraits/men/86.jpg"
},
{
  name: "Aditya Rao",
  text: "The elegance of the setting combined with exceptional cuisine makes it unforgettable.",
  image: "https://randomuser.me/api/portraits/men/90.jpg"
},
{
  name: "Nathan Scott",
  text: "An extraordinary culinary experience that reflects true craftsmanship.",
  image: "https://randomuser.me/api/portraits/men/95.jpg"
},
{
  name: "Siddharth Mehra",
  text: "Perfect venue for celebrations. The hospitality and food are unmatched.",
  image: "https://randomuser.me/api/portraits/men/99.jpg"
}
];

const TestimonialPage = () => {
  return (
    <div className="testimonial-page">

      {/* HERO */}
      <section className="testimonial-hero">
        <h1>What Our Guests Say</h1>
        <p>Experiences that speak for themselves</p>
      </section>

      {/* FEATURED */}
      <section className="featured-testimonial">
        <div className="featured-card">
          <p>
            “Dining at Hotel Fine-Dine was more than just a meal — it was an
            experience I’ll cherish forever.”
          </p>
          <h3>— Priya Kapoor</h3>
        </div>
      </section>

      {/* GRID */}
      <section className="testimonial-grid">
        {testimonials.map((t, index) => (
          <div className="testimonial-card" key={index}>
            <img src={t.image} alt={t.name} />
            <p className="text">“{t.text}”</p>
            <h4>{t.name}</h4>
          </div>
        ))}
      </section>

      {/* QUOTE STRIP */}
      <section className="testimonial-quote">
        <p>
          “Where every visit becomes a memory worth repeating.”
        </p>
      </section>

    </div>
  );
};

export default TestimonialPage;