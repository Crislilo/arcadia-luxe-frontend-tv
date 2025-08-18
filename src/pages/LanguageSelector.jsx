import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import bg from "../assets/hotel-bg 2.jpg";
import "../styles/language-selector.css";

const languages = [
  { label: "English", code: "en" },
  { label: "Swahili", code: "sw" },
  { label: "French", code: "fr" },
  { label: "Arabic", code: "ar" },
  { label: "German", code: "de" },
];

export default function LanguageSelector() {
  const [focusedIndex, setFocusedIndex] = useState(0); // Include Back in the list
  const langRefs = useRef([]);
  const navigate = useNavigate();

  // Total items = languages + 1 (Back button)
  const totalItems = languages.length + 1;

  useEffect(() => {
    if (langRefs.current[focusedIndex]) {
      langRefs.current[focusedIndex].focus();
    }
  }, [focusedIndex]);

  const handleSelect = (langCode) => {
    localStorage.setItem("preferredLanguage", langCode);
    navigate("/"); // Go back to Welcome page
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setFocusedIndex((prev) => (prev + 1) % totalItems);
    } else if (e.key === "ArrowUp") {
      setFocusedIndex((prev) => (prev - 1 + totalItems) % totalItems);
    } else if (e.key === "Enter") {
      if (focusedIndex === languages.length) {
        // Last item = Back button
        navigate("/");
      } else {
        handleSelect(languages[focusedIndex].code);
      }
    }
  };

  return (
    <div
      className="language-page"
      style={{ backgroundImage: `url(${bg})` }}
      onKeyDown={handleKeyDown}
      tabIndex="0"
    >
      <img src={logo} alt="Hotel Logo" className="hotel-logo" />
      <h1 className="language-title">Select Your Language</h1>

      <div className="language-grid">
        {languages.map((lang, idx) => (
          <div
            key={lang.code}
            className={`language-tile ${focusedIndex === idx ? "focused" : ""}`}
            tabIndex={-1}
            ref={(el) => (langRefs.current[idx] = el)}
            onClick={() => handleSelect(lang.code)}
          >
            {lang.label}
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link
          to="/"
          className={`back-button ${focusedIndex === languages.length ? "focused" : ""}`}
          ref={(el) => (langRefs.current[languages.length] = el)}
        >
          ⬅ Back to Main Page
        </Link>
      </div>
    </div>
  );
}
