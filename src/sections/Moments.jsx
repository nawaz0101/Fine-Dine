import './moments.css'

export default function Moments() {
  const items = [
    {
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
      quote: "Where families come together over unforgettable flavors."
    },
    {
      img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
      quote: "Every meal is a celebration of togetherness."
    },
    {
      img: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
      quote: "Creating memories, one plate at a time."
    },
    {
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      quote: "A place where laughter meets fine dining."
    }
  ]

  return (
    <section className="moments-section">
      <div className="container">

        <h2 className="section-title">Moments & Memories</h2>

        <div className="moments-grid">
          {items.map((item, index) => (
            <div className="moment-card" key={index}>
              <img src={item.img} alt="dining moment" />

              <div className="moment-overlay">
                <p>"{item.quote}"</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}