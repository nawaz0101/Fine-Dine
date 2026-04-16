import './signature.css'

export default function Signature() {
  return (
    <section className="signature section">
      <div className="container">

        <h2 className="section-title">Signature Experience</h2>

        <div className="signature-grid">

          <div className="card">
            <img src="https://images.unsplash.com/photo-1592514602976-eb5d741e0076?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <div className="overlay">
              <h3>Truffle Pasta</h3>
            </div>
          </div>

          <div className="card">
            <img src="https://plus.unsplash.com/premium_photo-1668618296258-584ba1727f1e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <div className="overlay">
              <h3>Grilled Salmon</h3>
            </div>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" />
            <div className="overlay">
              <h3>Gourmet Steak</h3>
            </div>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1564759191832-f377405570d1?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <div className="overlay">
              <h3>Classic Dessert</h3>
            </div>
          </div>


          

        </div>

      </div>
    </section>
  )
}