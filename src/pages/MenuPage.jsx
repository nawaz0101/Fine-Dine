import React, { useState } from "react";
import "./menupage.css";

const categories = ["All", "Starters", "Main Course", "Seafood", "Desserts", "Beverages"];

// SAMPLE DISHES (you can duplicate to reach 50)

const dishes = [
  {
    id: 1,
    name: "Truffle Mushroom Risotto",
    category: "Main Course",
    price: "₹620",
    desc: "Creamy arborio rice infused with truffle oil and parmesan.",
    img: "https://images.unsplash.com/photo-1697346443580-dc14e09c1809?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bXVzaHJvb20lMjBkaXNofGVufDB8fDB8fHww"
  },
  {
    id: 2,
    name: "Grilled Lemon Butter Salmon",
    category: "Seafood",
    price: "₹780",
    desc: "Fresh salmon glazed with lemon butter sauce.",
    img: "https://images.unsplash.com/photo-1611657366409-55549160be82?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZmlzaCUyMGRpc2h8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 3,
    name: "Herb Roasted Chicken",
    category: "Main Course",
    price: "₹550",
    desc: "Juicy roasted chicken with rosemary and garlic.",
    img: "https://images.unsplash.com/photo-1633436375795-12b3b339712f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hpY2tlbiUyMGRpc2h8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 4,
    name: "Paneer Tikka",
    category: "Starters",
    price: "₹380",
    desc: "Grilled paneer cubes marinated in rich Indian spices.",
    img: "https://images.unsplash.com/photo-1690401769082-5f475f87fb22?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBhbmVlciUyMHRpa2thfGVufDB8fDB8fHww"
  },
  {
    id: 5,
    name: "Classic Margherita Pizza",
    category: "Main Course",
    price: "₹420",
    desc: "Wood-fired pizza with fresh basil and mozzarella.",
    img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBpenphfGVufDB8fDB8fHww"
  },
  {
    id: 6,
    name: "Garlic Butter Prawns",
    category: "Seafood",
    price: "₹690",
    desc: "Succulent prawns sautéed in garlic butter.",
    img: "https://images.unsplash.com/photo-1632660345494-9cc2607f89c2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnV0dGVyJTIwcHJhd25zfGVufDB8fDB8fHww"
  },
  {
    id: 7,
    name: "Chicken Caesar Salad",
    category: "Starters",
    price: "₹350",
    desc: "Fresh lettuce with grilled chicken and creamy dressing.",
    img: "https://images.unsplash.com/photo-1670237735381-ac5c7fa72c51?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hpY2tlbiUyMHNhbGFkfGVufDB8fDB8fHww"
  },
  {
    id: 8,
    name: "Sushi Platter",
    category: "Seafood",
    price: "₹820",
    desc: "Assorted sushi with fresh fish and seasoned rice.",
    img: "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VzaGklMjBwbGF0dGVyfGVufDB8fDB8fHww"
  },
  {
    id: 9,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: "₹300",
    desc: "Warm cake with a rich molten chocolate center.",
    img: "https://images.unsplash.com/photo-1768342068919-1ee67c1053ba?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNob2NvbGF0ZSUyMGxhdmF8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 10,
    name: "Fresh Mint Mojito",
    category: "Beverages",
    price: "₹220",
    desc: "Refreshing drink with mint, lime, and sparkling soda.",
    img: "https://media.istockphoto.com/id/520942974/photo/top-view-cocktail-green-ice-mint-shadow-superior-zenithal.webp?a=1&b=1&s=612x612&w=0&k=20&c=vFN1el5QMwMbB_JRr-qRLWWt6kmUhLKA9ulklU-PSzs="
  },
  {
  id: 11,
  name: "Spaghetti Aglio e Olio",
  category: "Main Course",
  price: "₹480",
  desc: "Classic Italian pasta with garlic, olive oil, and chili flakes.",
  img: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3BhZ2V0dGl8ZW58MHx8MHx8fDA%3D"
},
{
  id: 12,
  name: "Veg Hakka Noodles",
  category: "Main Course",
  price: "₹300",
  desc: "Stir-fried noodles with fresh vegetables and soy sauce.",
  img: "https://images.unsplash.com/photo-1716535232838-cc7642aa19d9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dmVnJTIwbm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 13,
  name: "BBQ Chicken Wings",
  category: "Starters",
  price: "₹420",
  desc: "Crispy wings tossed in smoky barbecue sauce.",
  img: "https://images.unsplash.com/photo-1645371958635-88dd6c8e1be7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2hpY2tlbiUyMHdpbmdzfGVufDB8fDB8fHww"
},
{
  id: 14,
  name: "Mutton Rogan Josh",
  category: "Main Course",
  price: "₹720",
  desc: "Slow-cooked mutton curry with rich Kashmiri spices.",
  img: "https://images.unsplash.com/photo-1769681375998-1b231dcbe363?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bXV0dG9uJTIwZGlzaHxlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 15,
  name: "Greek Salad",
  category: "Starters",
  price: "₹350",
  desc: "Fresh salad with feta cheese, olives, and veggies.",
  img: "https://images.unsplash.com/photo-1599021419847-d8a7a6aba5b4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlZWslMjBzYWxhZHxlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 16,
  name: "Tandoori Fish",
  category: "Seafood",
  price: "₹650",
  desc: "Fish marinated in spices and grilled in tandoor.",
  img: "https://plus.unsplash.com/premium_photo-1764202469060-8637fe93e590?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGFuZG9vcmklMjBmaXNofGVufDB8fDB8fHww"
},
{
  id: 17,
  name: "Veggie Burger",
  category: "Fast Food",
  price: "₹250",
  desc: "Grilled vegetable patty with lettuce and sauces.",
  img: "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVnJTIwYnVyZ2VyfGVufDB8fDB8fHww"
},
{
  id: 18,
  name: "Pancake Stack",
  category: "Desserts",
  price: "₹320",
  desc: "Fluffy pancakes served with syrup and butter.",
  img: "https://images.unsplash.com/photo-1565299543923-37dd37887442?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFuY2FrZXxlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 19,
  name: "Cold Coffee",
  category: "Beverages",
  price: "₹200",
  desc: "Chilled coffee blended with milk and ice cream.",
  img: "https://images.unsplash.com/photo-1642647391072-6a2416f048e5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29sZCUyMGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 20,
  name: "Masala Dosa",
  category: "South Indian",
  price: "₹180",
  desc: "Crispy dosa stuffed with spiced potato filling.",
  img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D"
},
{
    id: 21,
    name: "Truffle Mushroom Risotto",
    category: "Main Course",
    price: "₹620",
    desc: "Creamy arborio rice infused with truffle oil and parmesan.",
    img: "https://images.unsplash.com/photo-1697346443580-dc14e09c1809?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bXVzaHJvb20lMjBkaXNofGVufDB8fDB8fHww"
  },
  {
    id: 22,
    name: "Grilled Lemon Butter Salmon",
    category: "Seafood",
    price: "₹780",
    desc: "Fresh salmon glazed with lemon butter sauce.",
    img: "https://images.unsplash.com/photo-1611657366409-55549160be82?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZmlzaCUyMGRpc2h8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 23,
    name: "Herb Roasted Chicken",
    category: "Main Course",
    price: "₹550",
    desc: "Juicy roasted chicken with rosemary and garlic.",
    img: "https://images.unsplash.com/photo-1633436375795-12b3b339712f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hpY2tlbiUyMGRpc2h8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 24,
    name: "Paneer Tikka",
    category: "Starters",
    price: "₹380",
    desc: "Grilled paneer cubes marinated in rich Indian spices.",
    img: "https://images.unsplash.com/photo-1690401769082-5f475f87fb22?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBhbmVlciUyMHRpa2thfGVufDB8fDB8fHww"
  },
  {
    id: 25,
    name: "Classic Margherita Pizza",
    category: "Main Course",
    price: "₹420",
    desc: "Wood-fired pizza with fresh basil and mozzarella.",
    img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBpenphfGVufDB8fDB8fHww"
  },
  {
    id: 26,
    name: "Garlic Butter Prawns",
    category: "Seafood",
    price: "₹690",
    desc: "Succulent prawns sautéed in garlic butter.",
    img: "https://images.unsplash.com/photo-1632660345494-9cc2607f89c2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnV0dGVyJTIwcHJhd25zfGVufDB8fDB8fHww"
  },
  {
    id: 27,
    name: "Chicken Caesar Salad",
    category: "Starters",
    price: "₹350",
    desc: "Fresh lettuce with grilled chicken and creamy dressing.",
    img: "https://images.unsplash.com/photo-1670237735381-ac5c7fa72c51?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hpY2tlbiUyMHNhbGFkfGVufDB8fDB8fHww"
  },
  {
    id: 28,
    name: "Sushi Platter",
    category: "Seafood",
    price: "₹820",
    desc: "Assorted sushi with fresh fish and seasoned rice.",
    img: "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VzaGklMjBwbGF0dGVyfGVufDB8fDB8fHww"
  },
  {
    id: 29,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: "₹300",
    desc: "Warm cake with a rich molten chocolate center.",
    img: "https://images.unsplash.com/photo-1768342068919-1ee67c1053ba?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNob2NvbGF0ZSUyMGxhdmF8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 30,
    name: "Fresh Mint Mojito",
    category: "Beverages",
    price: "₹220",
    desc: "Refreshing drink with mint, lime, and sparkling soda.",
    img: "https://media.istockphoto.com/id/520942974/photo/top-view-cocktail-green-ice-mint-shadow-superior-zenithal.webp?a=1&b=1&s=612x612&w=0&k=20&c=vFN1el5QMwMbB_JRr-qRLWWt6kmUhLKA9ulklU-PSzs="
  },
  {
    id: 31,
    name: "Spaghetti Aglio e Olio",
    category: "Main Course",
    price: "₹480",
    desc: "Classic Italian pasta with garlic, olive oil, and chili flakes.",
    img: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3BhZ2V0dGl8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 32,
    name: "Veg Hakka Noodles",
    category: "Main Course",
    price: "₹300",
    desc: "Stir-fried noodles with fresh vegetables and soy sauce.",
    img: "https://images.unsplash.com/photo-1716535232838-cc7642aa19d9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dmVnJTIwbm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 33,
    name: "BBQ Chicken Wings",
    category: "Starters",
    price: "₹420",
    desc: "Crispy wings tossed in smoky barbecue sauce.",
    img: "https://images.unsplash.com/photo-1645371958635-88dd6c8e1be7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2hpY2tlbiUyMHdpbmdzfGVufDB8fDB8fHww"
  },
  {
    id: 34,
    name: "Mutton Rogan Josh",
    category: "Main Course",
    price: "₹720",
    desc: "Slow-cooked mutton curry with rich Kashmiri spices.",
    img: "https://images.unsplash.com/photo-1769681375998-1b231dcbe363?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bXV0dG9uJTIwZGlzaHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 35,
    name: "Greek Salad",
    category: "Starters",
    price: "₹350",
    desc: "Fresh salad with feta cheese, olives, and veggies.",
    img: "https://images.unsplash.com/photo-1599021419847-d8a7a6aba5b4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlZWslMjBzYWxhZHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 36,
    name: "Tandoori Fish",
    category: "Seafood",
    price: "₹650",
    desc: "Fish marinated in spices and grilled in tandoor.",
    img: "https://plus.unsplash.com/premium_photo-1764202469060-8637fe93e590?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGFuZG9vcmklMjBmaXNofGVufDB8fDB8fHww"
  },
  {
    id: 37,
    name: "Veggie Burger",
    category: "Fast Food",
    price: "₹250",
    desc: "Grilled vegetable patty with lettuce and sauces.",
    img: "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVnJTIwYnVyZ2VyfGVufDB8fDB8fHww"
  },
  {
    id: 38,
    name: "Pancake Stack",
    category: "Desserts",
    price: "₹320",
    desc: "Fluffy pancakes served with syrup and butter.",
    img: "https://images.unsplash.com/photo-1565299543923-37dd37887442?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFuY2FrZXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 39,
    name: "Cold Coffee",
    category: "Beverages",
    price: "₹200",
    desc: "Chilled coffee blended with milk and ice cream.",
    img: "https://images.unsplash.com/photo-1642647391072-6a2416f048e5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29sZCUyMGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 40,
    name: "Masala Dosa",
    category: "South Indian",
    price: "₹180",
    desc: "Crispy dosa stuffed with spiced potato filling.",
    img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D"
  }


];

const MenuPage = () => {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");

  const filtered = dishes.filter((dish) => {
    return (
      (active === "All" || dish.category === active) &&
      dish.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <section className="menu-page">

      {/* Title */}
      <h1 className="menu-page-title">Our Menu</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search dishes..."
        className="search-bar"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Categories */}
      <div className="category-row">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={active === cat ? "active" : ""}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="menu-grid">
        {filtered.map((dish) => (
          <div className="menu-card" key={dish.id}>
            <img src={dish.img} alt={dish.name} />

            <div className="menu-info">
              <h3>{dish.name}</h3>
              <p>{dish.desc}</p>
              <span>{dish.price}</span>
            </div>
          </div>
        ))}
      </div>
      {/* FOOTER */}
<footer className="menu-footer">
  <div className="menu-footer-container">

    <div className="menu-footer-brand">
      <h2>Fine-Dine</h2>
      <p>Where every dish tells a story of elegance and taste.</p>
    </div>

    <div className="menu-footer-links">
      <h4>Explore</h4>
      <p>Home</p>
      <p>Menu</p>
      <p>Reservations</p>
      <p>Contact</p>
    </div>

    <div className="menu-footer-contact">
      <h4>Contact</h4>
      <p>+91 98765 43210</p>
      <p>fine-dine@email.com</p>
      <p>Downtown, Luxury Street</p>
    </div>

  </div>

  <div className="menu-footer-bottom">
    <p>© 2026 Fine-Dine. Crafted with elegance.</p>
  </div>
</footer>
      

    </section>
  );
};

export default MenuPage;