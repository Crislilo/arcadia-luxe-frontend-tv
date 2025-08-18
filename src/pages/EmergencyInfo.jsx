import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import bg from "../assets/emergency-bg.jpg";
import "../styles/EmergencyInfo.css";

export default function EmergencyInfo() {
  const items = [
    "📞 Hotel Reception: Dial 0 on the Intercom",
    "🚨 Emergency: Dial 999 or ask Front Desk",
    "🗺️ Hotel Layout: Posted near elevator",
    "🔐 Fire Exits: Marked on every floor",
    "🛟 First Aid: Available at reception",
  ];

  const [focusedIndex, setFocusedIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    itemRefs.current[focusedIndex]?.focus();
  }, [focusedIndex]);

  const handleKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        setFocusedIndex((prev) =>
          prev < items.length ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        setFocusedIndex((prev) =>
          prev > 0 ? prev - 1 : prev
        );
        break;
      case "Enter":
        if (focusedIndex === items.length) {
          itemRefs.current[focusedIndex]?.click();
        }
        break;
      default:
        break;
    }
  };

  return (
    <div
      className="emergency-page"
      style={{ backgroundImage: `url(${bg})` }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <img src={logo} alt="Hotel Logo" className="emergency-logo" />
      <h1 className="emergency-title">Emergency & Hotel Info</h1>

      <ul className="emergency-list">
        {items.map((item, idx) => (
          <li
            key={idx}
            ref={(el) => (itemRefs.current[idx] = el)}
            tabIndex={-1}
            className={focusedIndex === idx ? "focused" : ""}
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <Link
          to="/"
          className={`back-button ${
            focusedIndex === items.length ? "focused" : ""
          }`}
          ref={(el) => (itemRefs.current[items.length] = el)}
          tabIndex={-1}
        >
          ⬅ Back to Main Page
        </Link>
      </div>
    </div>
  );
}
