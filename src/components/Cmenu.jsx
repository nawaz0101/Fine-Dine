import React from "react";
import "./cmenu.css";

const menuItems = [
  {
    id: 1,
    name: "Fish Dish",
    desc: "Spicy Fish Dish",
    img: "https://plus.unsplash.com/premium_photo-1671809039835-fd2073cb956a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Veg Dish",
    desc: "Veg Platter",
    img: "https://images.unsplash.com/photo-1676037150408-4b59a542fa7c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Tomato Rice with herbs",
    desc: "Juicy tenderloin with herb",
    img: "https://images.unsplash.com/photo-1773620494047-50cb58f59bc5?q=80&w=881&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Classic Pasta",
    desc: "Authentic Italian pasta with rich tomato base",
    img: "https://images.unsplash.com/photo-1714559900136-8185dae0116a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    name: "Gourmet Burger",
    desc: "Premium beef patty with melted cheddar",
    img: "https://images.unsplash.com/photo-1632898657999-ae6920976661?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    name: "Sushi Platter",
    desc: "Fresh handcrafted sushi selection",
    img: "https://images.unsplash.com/photo-1764183122524-974ccfb709fd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    name: "Roasted Chicken",
    desc: "Perfectly roasted with aromatic herbs",
    img: "https://images.unsplash.com/photo-1736952332338-44dc07283462?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    name: "Chocolate Delight",
    desc: "Decadent dessert with rich cocoa layers",
    img: "https://images.unsplash.com/photo-1514424350208-755887f7b374?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 9,
    name: "Roasted Chicken",
    desc: "Perfectly roasted with aromatic herbs",
    img: "https://images.unsplash.com/photo-1736952332338-44dc07283462?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 10,
    name: "Chocolate Delight",
    desc: "Decadent dessert with rich cocoa layers",
    img: "https://images.unsplash.com/photo-1514424350208-755887f7b374?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const CuratedMenu = () => {
  return (
    <section className="menu-section">
      <h2 className="menu-title">Curated Menu</h2>

      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={item.id}>
            <img src={item.img} alt={item.name} />

            <div className="menu-overlay">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="menu-btn-container">
        <button className="menu-btn" onClick={()=>navigate("/menu")}>Explore Full Menu</button>
      </div>
    </section>
  );
};

export default CuratedMenu;