import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import foodImg from "../assets/services/food.png";
import foodImg1 from "../assets/pool.webp";
import foodImg2 from "../assets/sauna.webp";
import foodImg4 from "../assets/housekeeping.jpg";
import foodImg5 from "../assets/concierge.jpg";
import foodImg6 from "../assets/extraAmenities.jpg";
import "../styles/main.css";

const services = [
  {
    id: 1,
    title: "Order Food & Beverages",
    description: "Explore our room service menu with local and international dishes.",
    image: foodImg
  },
  {
    id: 2,
    title: "Housekeeping",
    description: "Request extra towels, pillows, laundry or room cleaning.",
    image: foodImg4
  },
  {
    id: 3,
    title: "Gym and Spa",
    description: "Book a massage or beauty treatment directly to your room.",
    image: foodImg2
  },
  {
    id: 4,
    title: "Extra Amenities",
    description: "Get robes, slippers, phone chargers or other essentials.",
    image: foodImg6
  },
  {
    id: 5,
    title: "Swimming Pool Access",
    description: "Get to experience our Heated Pool.",
    image: foodImg1
  },
  {
    id: 6,
    title: "Concierge Requests",
    description: "Schedule a wake-up call, transport or tour assistance.",
    image: foodImg5
  }
];

export default function RoomService() {
  const [focusedIndex, setFocusedIndex] = useState(0); // 0–5 for services, 6 = Back
  const tileRefs = useRef([]);
  const navigate = useNavigate();
  const columns = 2; // Two cards per row

  useEffect(() => {
    if (tileRefs.current[focusedIndex]) {
      tileRefs.current[focusedIndex].focus();
    }
  }, [focusedIndex]);

  const handleKeyDown = (e) => {
    const totalItems = services.length + 1; // +1 for Back button

    if (e.key === "ArrowRight") {
      setFocusedIndex((prev) => (prev + 1) % totalItems);
    } else if (e.key === "ArrowLeft") {
      setFocusedIndex((prev) => (prev - 1 + totalItems) % totalItems);
    } else if (e.key === "ArrowDown") {
      setFocusedIndex((prev) => {
        const next = prev + columns;
        return next < totalItems ? next : prev;
      });
    } else if (e.key === "ArrowUp") {
      setFocusedIndex((prev) => {
        const next = prev - columns;
        return next >= 0 ? next : prev;
      });
   } else if (e.key === "Enter") {
if (e.key === "Enter") {
  if (focusedIndex === services.length) {
    navigate("/"); // Back button
  } else if (focusedIndex === 0) {
    navigate("/cafes-and-restaurants"); // "Order Food & Beverages"
  } else if (focusedIndex === 1) {
    navigate("/housekeeping"); // ✅ "Housekeeping"
  } else {
    alert(`Requested: ${services[focusedIndex].title}`);
  }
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
        <img src={logo} alt="Hotel Logo" className="hotel-logo" />
        <h1 className="headline">Room Service & Requests</h1>
        <p className="subtext">
          Tap to request or schedule any of the services below.
        </p>

        <div className="grid-container">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`event-card ${focusedIndex === index ? "focused" : ""}`}
              tabIndex={-1}
              ref={(el) => (tileRefs.current[index] = el)}
onClick={() => {
  if (index === 0) {
    navigate("/cafes-and-restaurants");
  } else if (index === 1) {
    navigate("/housekeeping"); // ✅ Add this line
  } else {
    alert(`Requested: ${service.title}`);
  }
}}


            >
              <img src={service.image} alt={service.title} />
              <div className="content">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <button className="request-button">Request</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            to="/"
            className={`back-button ${focusedIndex === services.length ? "focused" : ""}`}
            ref={(el) => (tileRefs.current[services.length] = el)}
          >
            ⬅ Back to Main Page
          </Link>
        </div>
      </div>
    </div>
  );
}
