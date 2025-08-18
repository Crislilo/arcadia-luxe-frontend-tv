// HashmisDishesMenu.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function HashmisDishesMenu() {
  const navigate = useNavigate();

  return (
    <div className="background-section" style={{ backgroundImage: "url('/assets/hotel-bg.jpg')" }}>
      <div className="overlay">
        <h1 className="headline">Hashmis Dishes Menu</h1>
        <p className="subtext">Indian barbecue, slow-cooked and marinated to perfection.</p>
        {/* Menu items go here */}
        <button className="back-button" onClick={() => navigate("/cafe-and-restaurants")}>⬅ Back to Cafés</button>
      </div>
    </div>
  );
}
