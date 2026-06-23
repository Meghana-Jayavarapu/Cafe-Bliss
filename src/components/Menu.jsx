import { useState } from "react";

function Menu() {
  const [success, setSuccess] = useState(false);

  const menuItems = [
    {
      name: "Cappuccino",
      price: "₹180",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
      description: "Rich espresso with steamed milk foam."
    },
    {
      name: "Latte",
      price: "₹220",
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800",
      description: "Smooth coffee blended with creamy milk."
    },
    {
      name: "Cold Coffee",
      price: "₹190",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
      description: "Refreshing chilled coffee for hot days."
    },
    {
      name: "Espresso",
      price: "₹150",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
      description: "Strong and bold coffee shot."
    },
    {
      name: "Mocha",
      price: "₹240",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800",
      description: "Chocolate flavored premium coffee."
    },
    {
      name: "Americano",
      price: "₹170",
      image: "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=800",
      description: "Classic espresso with hot water."
    },
    {
      name: "Chocolate Brownie",
      price: "₹150",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
      description: "Soft brownie loaded with chocolate."
    },
    {
      name: "Cheesecake",
      price: "₹220",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
      description: "Creamy cheesecake dessert."
    },
    {
      name: "Blueberry Muffin",
      price: "₹130",
      image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800",
      description: "Freshly baked blueberry muffin."
    },
    {
      name: "Burger Combo",
      price: "₹299",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      description: "Burger, fries and cold drink combo."
    },
    {
      name: "Cheese Pizza",
      price: "₹349",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
      description: "Freshly baked pizza with extra cheese."
    },
    {
      name: "Veg Sandwich",
      price: "₹180",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800",
      description: "Healthy grilled sandwich."
    },
    {
      name: "French Fries",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",
      description: "Crispy golden fries."
    },
    {
      name: "Pasta Alfredo",
      price: "₹280",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
      description: "Creamy white sauce pasta."
    },
    {
      name: "Garlic Bread",
      price: "₹160",
      image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=800",
      description: "Fresh baked garlic bread."
    }
  ];

  const handleOrder = () => {
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 2000);
  };

  return (
    <>
      <section id="menu" className="menu-section">
        <h2>Our Best Sellers</h2>

        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div className="menu-card" key={index}>
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <span>{item.price}</span>

              <button
                className="order-btn"
                onClick={handleOrder}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {success && (
        <div className="success-popup">
          ✅ Order Successful
        </div>
      )}
    </>
  );
}

export default Menu;