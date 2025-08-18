import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "../styles/main.css";

export default function WelcomePage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [weather] = useState({ temp: 22, condition: "⛅" }); // Default
  const navRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (navRefs.current[focusedIndex]) {
      navRefs.current[focusedIndex].focus();
    }
  }, [focusedIndex]);

  const handleKeyDown = (e) => {
    const total = navRefs.current.length;
    if (e.key === "ArrowRight") {
      setFocusedIndex((prev) => (prev + 1) % total);
    } else if (e.key === "ArrowLeft") {
      setFocusedIndex((prev) => (prev - 1 + total) % total);
    } else if (e.key === "Enter") {
      navRefs.current[focusedIndex]?.click();
      navigate("/");
    }
  };

  const getTimeGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning ";
    else if (hour < 16) return "Good Afternoon ";
    else return "Good Evening ";
  };

  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = currentTime.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleExitToTV = () => {
    alert("To return to TV, press the Home or Back button on your remote control.");
  };

  return (
    <div
      className="welcome-page"
      onKeyDown={handleKeyDown}
      tabIndex="0"
    >
      {/* Weather Panel outside the overlay */}
      <div className="weather-panel">
        <div className="weather-temp">{weather.temp}°C</div>
        <div className="weather-condition">{weather.condition}</div>
      </div>

      <div className="overlay">
        <div className="time-date-display">
          <div className="time">{formattedTime}</div>
          <div className="date">{formattedDate}</div>
        </div>

        <img src={logo} alt="Hotel Logo" className="hotel-logo" />
        <h1 className="headline">{getTimeGreeting()}, Guest!</h1>
        <h2 className="headline">Welcome to Broadwalk Residency</h2>
        <p className="subtext">Your luxurious comfort starts here.</p>

        <div className="nav-buttons">
          <Link to="/room-service" ref={(el) => (navRefs.current[0] = el)}>Room Service</Link>
          <Link to="/gallery" ref={(el) => (navRefs.current[1] = el)}>Events & Gallery</Link>
          <Link to="/language" ref={(el) => (navRefs.current[2] = el)}>Language</Link>
          <Link to="/feedback" ref={(el) => (navRefs.current[3] = el)}>Feedback</Link>
          <Link to="/emergency" ref={(el) => (navRefs.current[4] = el)}>Emergency Info</Link>

          <div className="announcement-bar"></div>
          <div className="announcement-text">
            
          </div>

          <button
            className="exit-tv-button"
            onClick={handleExitToTV}
            ref={(el) => (navRefs.current[5] = el)}
          >
            Exit to TV / Watch DStv or Netflix
          </button>
        </div>
      </div>
    </div>
  );
}
