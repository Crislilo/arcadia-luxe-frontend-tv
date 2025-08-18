// src/pages/CafeAndRestaurants.jsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/RoomService.css";
import logo from "../assets/food2.png";
import logo1 from "../assets/Black+Olive.webp";
import logo2 from "../assets/hashmi.jpg";
import logo3 from "../assets/pablos-pizza.webp";
import logo4 from "../assets/Tomoca-logo.webp";
import logo5 from "../assets/Cinnamon-logo.webp";
const cafes = [
  { id: 1, name: "Sweet PiliPili", path: "/restaurant-menu/sweet-pilipili", description: "Elegant skyline views, bold spices, vibrant flavors, and dishes that hit the spot.", image: logo },
  { id: 2, name: "Bro-Cafe", path: "/restaurant-menu/bro-cafe", description: "Bro-Cafe: great coffee, hearty bites, and chill vibes all day.", image: logo5 },
  { id: 3, name: "Hashmis Dishes", path: "/restaurant-menu/hashmis-dishes", description: "Indian barbecue, slow-cooked and marinated to perfection.", image: logo2 },
  { id: 4, name: "Pablos MexoBar", path: "/restaurant-menu/pablos-mexican", description: "Pablo’s serves up bold Mexican flavors tacos, burritos, and sizzling favorites in every bite.", image: logo3 },
  { id: 5, name: "TOMOCA COFFEE KENYA", path: "/restaurant-menu/tomoca-coffee", description: "Experience the rich aroma and bold flavor of Ethiopia’s finest", image: logo4 },
  { id: 6, name: "Black-Olive", path: "/restaurant-menu/black-olive", description: "From bold coffee and soothing tea to pasta, pizza, and creamy milkshakes, something for every craving, any time of day.", image: logo1 }
];

export default function CafeAndRestaurants() {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const tileRefs = useRef([]);
  const navigate = useNavigate();
  const columns = 2;

  useEffect(() => {
    if (tileRefs.current[focusedIndex]) {
      tileRefs.current[focusedIndex].focus();
    }
  }, [focusedIndex]);

  const handleKeyDown = (e) => {
    const totalItems = cafes.length + 1; // +1 for Back

    if (e.key === "ArrowRight") {
      setFocusedIndex((prev) => (prev + 1) % totalItems);
    } else if (e.key === "ArrowLeft") {
      setFocusedIndex((prev) => (prev - 1 + totalItems) % totalItems);
    } else if (e.key === "ArrowDown") {
      const next = focusedIndex + columns;
      setFocusedIndex(next < totalItems ? next : focusedIndex);
    } else if (e.key === "ArrowUp") {
      const next = focusedIndex - columns;
      setFocusedIndex(next >= 0 ? next : focusedIndex);
    } else if (e.key === "Enter") {
      if (focusedIndex === cafes.length) {
        navigate("/room-service");
      } else {
        navigate(cafes[focusedIndex].path);
      }
    }
  };

  return (
    <div
      className="background-section"
      style={{ backgroundImage: "url('/assets/hotel-bg.jpg')" }}
      onKeyDown={handleKeyDown}
      tabIndex="0"
    >
      <div className="overlay">
        <h1 className="headline">Cafés & Restaurants</h1>
        <p className="subtext">Explore the variety of dining options available at Broadwalk Mall & Residency.</p>

        <div className="grid-container">
          {cafes.map((cafe, index) => (
            <div
              key={cafe.id}
              className={`event-card ${focusedIndex === index ? "focused" : ""}`}
              tabIndex={-1}
              ref={(el) => (tileRefs.current[index] = el)}
              onClick={() => navigate(cafe.path)}
            >
              <img src={cafe.image} alt={cafe.name} />
              <div className="content">
                <h2>{cafe.name}</h2>
                <p>{cafe.description}</p>
                <button className="request-button">View Menu</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <button
            className={`back-button ${focusedIndex === cafes.length ? "focused" : ""}`}
            ref={(el) => (tileRefs.current[cafes.length] = el)}
            onClick={() => navigate("/room-service")}
          >
            ⬅ Back to Room Service
          </button>
        </div>
      </div>
    </div>
  );
}
