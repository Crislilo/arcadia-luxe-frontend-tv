// PablosMexicanMenu.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function PablosMexicanMenu() {
  const navigate = useNavigate();

  return (
    <div className="background-section" style={{ backgroundImage: "url('/assets/hotel-bg.jpg')" }}>
      <div className="overlay">
        <h1 className="headline">Pablo's Mexican Food House Menu</h1>
        <p className="subtext">Bold Mexican flavors – tacos, burritos, and more.</p>
        {/* Menu items go here */}
        <button className="back-button" onClick={() => navigate("/cafe-and-restaurants")}>⬅ Back to Cafés</button>
      </div>
    </div>
  );
}