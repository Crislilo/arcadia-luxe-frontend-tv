// BroCafeMenu.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function BroCafeMenu() {
  const navigate = useNavigate();

  return (
    <div className="background-section" style={{ backgroundImage: "url('/assets/hotel-bg.jpg')" }}>
      <div className="overlay">
        <h1 className="headline">Bro-Cafe Menu</h1>
        <p className="subtext">Great coffee, hearty bites, and chill vibes.</p>
        {/* Menu items go here */}
        <button className="back-button" onClick={() => navigate("/cafe-and-restaurants")}>⬅ Back to Cafés</button>
      </div>
    </div>
  );
}