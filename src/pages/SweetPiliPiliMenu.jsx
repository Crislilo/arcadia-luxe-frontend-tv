import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SweetPiliPiliMenu.css";
import logo from "../assets/food2.png";

const SweetPiliPiliMenu = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      id: 1,
      name: "Spicy Grilled Chicken",
      price: 950,
      offerPrice: 750,
      image: "/assets/menus/pilipili1.jpg",
      onOffer: true,
    },
    {
      id: 2,
      name: "Swahili Fish Curry",
      price: 1100,
      offerPrice: 900,
      image: "/assets/menus/pilipili2.jpg",
      onOffer: true,
    },
    {
      id: 3,
      name: "Coconut Biryani",
      price: 1000,
      image: "/assets/menus/pilipili3.jpg",
      onOffer: false,
    },
    {
      id: 4,
      name: "Tangawizi Beef Stew",
      price: 1200,
      image: "/assets/menus/pilipili4.jpg",
      onOffer: false,
    },
  ];

  const [focusedIndex, setFocusedIndex] = useState(0);
  const menuRefs = useRef([]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown") {
        setFocusedIndex((prev) => (prev + 1) % (menuItems.length + 1)); // +1 for back button
      } else if (e.key === "ArrowUp") {
        setFocusedIndex((prev) => (prev - 1 + (menuItems.length + 1)) % (menuItems.length + 1));
      } else if (e.key === "Enter") {
        if (focusedIndex === menuItems.length) {
          navigate("/cafeandrestaurants");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusedIndex, menuItems.length, navigate]);

  useEffect(() => {
    const currentRef = menuRefs.current[focusedIndex];
    if (currentRef) currentRef.focus();
  }, [focusedIndex]);

  return (
    <div className="menu-page">
      <div className="overlay">
        <header className="menu-header centered-header">
          <img
            src= {logo}
            alt="Sweet PiliPili Logo"
            className="restaurant-logo"
          />
          <h1>Sweet PiliPili Restaurant Menu</h1>
        </header>

        <section className="menu-items">
          {menuItems.map((item, index) => (
            <div
              key={item.id}
              className={`menu-card ${focusedIndex === index ? "focused" : ""}`}
              tabIndex={0}
              ref={(el) => (menuRefs.current[index] = el)}
            >
              <img src={item.image} alt={item.name} className="menu-image" />
              <div className="menu-info">
                <h2>{item.name}</h2>
                {item.onOffer ? (
                  <p className="price offer">
                    <span className="old-price">KES {item.price}</span> →{" "}
                    <span className="new-price">KES {item.offerPrice}</span>
                    <span className="offer-badge">On Offer</span>
                  </p>
                ) : (
                  <p className="price">KES {item.price}</p>
                )}
              </div>
            </div>
          ))}
        </section>

        <footer className="menu-footer">
          <div className="contact-info">
            <p>
              <strong>Contact:</strong> +254 712 345678
            </p>
            <p>
              <strong>Location:</strong> 2nd Floor, Broadwalk Mall
            </p>
          </div>
          <div className="qr-code">
            <img src="/assets/qr/pilipili-qr.png" alt="Scan to view online menu" />
            <p>Scan to view online menu</p>
          </div>
        </footer>

        <div className="bottom-back-button">
          <button
            className={`back-button ${focusedIndex === menuItems.length ? "focused" : ""}`}
            ref={(el) => (menuRefs.current[menuItems.length] = el)}
            onClick={() => navigate("/cafes-and-restaurants")}
          >
            ← Back to Restaurants
          </button>
        </div>
      </div>
    </div>
  );
};

export default SweetPiliPiliMenu;
