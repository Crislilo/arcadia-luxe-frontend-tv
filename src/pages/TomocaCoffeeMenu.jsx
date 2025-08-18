// TomocaCoffeeMenu.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function TomocaCoffeeMenu() {
  const navigate = useNavigate();

  return (
    <div className="background-section" style={{ backgroundImage: "url('/assets/hotel-bg.jpg')" }}>
      <div className="overlay">
        <h1 className="headline">TOMOCA Coffee Kenya Menu</h1>
        <p className="subtext">Experience the rich aroma and bold flavor of Ethiopia’s finest.</p>
        {/* Menu items go here */}
        <button className="back-button" onClick={() => navigate("/cafe-and-restaurants")}>⬅ Back to Cafés</button>
      </div>
    </div>
  );
}
