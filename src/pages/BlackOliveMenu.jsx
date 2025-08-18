// BlackOliveMenu.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function BlackOliveMenu() {
  const navigate = useNavigate();

  return (
    <div className="background-section" style={{ backgroundImage: "url('/assets/hotel-bg.jpg')" }}>
      <div className="overlay">
        <h1 className="headline">Black-Olive Menu</h1>
        <p className="subtext">Coffee, tea, pasta, pizza, and creamy milkshakes.</p>
        {/* Menu items go here */}
        <button className="back-button" onClick={() => navigate("/cafe-and-restaurants")}>⬅ Back to Cafés</button>
      </div>
    </div>
  );
}