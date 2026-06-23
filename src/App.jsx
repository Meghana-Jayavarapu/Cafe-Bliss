import "./App.css";

import { useState, useEffect } from "react";
import AOS from "aos";
import MyOrders from "./components/MyOrders";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";
import { TbEscalator } from "react-icons/tb";

 function App() {

  const [darkMode, setDarkMode] = useState(false);
  const [orders, setOrders] = useState([]);
const [showReservation, setShowReservation] = useState(false);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <div className={darkMode ? "dark-mode" : ""}>

      <button
        className="dark-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <Navbar />
      <Hero setShowReservation={setShowReservation} />
      <Menu
  orders={orders}
  setOrders={setOrders}
/>
      <About />
      <Gallery />
      <Stats />
    
      <MyOrders
  orders={orders}
  setOrders={setOrders}
/>
      <Testimonials />
<MyOrders
  orders={orders}
  setOrders={setOrders}
/>
<Footer />
      {showReservation && (
  <Reservation />
)}
      <a
        href="https://wa.me/919876543210"
        className="whatsapp-btn"
        target="_blank"
        rel="noreferrer"
      >
        💬
      </a>

    </div>
  );
}

export default App;