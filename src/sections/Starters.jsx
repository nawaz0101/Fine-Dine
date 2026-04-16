import './starters.css'

export default function Starters() {
  const items = [
    {
      name: "Bruschetta",
      desc: "A perfect balance of crisp bread and fresh toppings.",
      img: "https://images.unsplash.com/photo-1506280754576-f6fa8a873550"
    },
    {
      name: "Caesar Salad",
      desc: "Light, refreshing, and crafted with premium greens.",
      img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9"
    },
    {
      name: "Soup of the Day",
      desc: "Warm, comforting flavors prepared fresh daily.",
      img: "https://images.unsplash.com/photo-1547592180-85f173990554"
    },
    {
      name: "Cheese Platter",
      desc: "A curated selection of fine artisanal cheeses.",
      img: "https://images.unsplash.com/photo-1632862900366-24c6a79e38f8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
  ]

  return (
    <section className="starters section">
      <div className="container">

        <h2 className="section-title">Elegant Starters</h2>

        <div className="starters-grid">
          {items.map((item, index) => (
            <div className="starter-card" key={index}>
              <img src={item.img} alt={item.name} />

              <div className="starter-content">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}