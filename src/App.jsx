import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

// Landing page sections
import Hero from "./sections/Hero";
import Moments from "./sections/Moments";
import Signature from "./sections/SignatureDished";
import Starters from "./sections/Starters";
import Story from "./components/Story";
import CuratedMenu from "./components/Cmenu";
import Contact from "./components/Contact";

// Menu Page
import MenuPage from "./pages/MenuPage";
import ReservePage from "./pages/ReserveTable";
import AboutPage from "./pages/About";
import Testimonials from "./pages/Testimonials";
import ContactPage from "./pages/ContactPage";

/* Home Page Component (your current layout) */
const Home = () => {
  return (
    <>
      <Hero />
      <Signature />
      <Starters />
      <Moments />
      <CuratedMenu />
      <Story />
      <Contact />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Menu Page */}
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/reserve" element={<ReservePage/>}/>
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/testimonials" element={<Testimonials/>}/>
        <Route path="/contact" element={<ContactPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;