import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import bg from "../assets/feedback-bg.jpg";
import "../styles/RoomFeedback.css";

const categories = [
  "Overall Stay",
  "Cleanliness",
  "Service",
  "Room Comfort",
  "Food & Beverage",
  "Amenities",
  "Value for Money",
];

const emojis = ["😞", "😐", "😊", "😃", "😍"];

export default function RoomFeedbackTV() {
  const [selectedRow, setSelectedRow] = useState(0);
  const [ratings, setRatings] = useState(Array(categories.length).fill(3));
  const rowRefs = useRef([]);
  const navigate = useNavigate();

  const totalRows = categories.length + 2; // includes Submit + Back

  useEffect(() => {
    rowRefs.current[selectedRow]?.focus();
  }, [selectedRow]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setSelectedRow((prev) => Math.min(prev + 1, totalRows - 1));
    } else if (e.key === "ArrowUp") {
      setSelectedRow((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "ArrowRight") {
      if (selectedRow < categories.length) {
        setRatings((prev) => {
          const updated = [...prev];
          updated[selectedRow] = Math.min(updated[selectedRow] + 1, 5);
          return updated;
        });
      }
    } else if (e.key === "ArrowLeft") {
      if (selectedRow < categories.length) {
        setRatings((prev) => {
          const updated = [...prev];
          updated[selectedRow] = Math.max(updated[selectedRow] - 1, 1);
          return updated;
        });
      }
    } else if (e.key === "Enter") {
      if (selectedRow === categories.length) {
        // Submit feedback
        const summary = categories
          .map((cat, i) => `• ${cat}: ${ratings[i]} (${emojis[ratings[i] - 1]})`)
          .join("\n");
        alert(`🎉 Thank you for your feedback!\n\n${summary}`);
      } else if (selectedRow === categories.length + 1) {
        // Navigate back
        navigate("/");
      }
    }
  };

  return (
    <div
      className="feedback-page"
      style={{ backgroundImage: `url(${bg})` }}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="feedback-box">
        <img src={logo} className="feedback-logo" alt="Logo" />
        <h1 className="feedback-title centered-title">✨ Rate Your Stay ✨</h1>

        {categories.map((cat, index) => (
          <div
            key={index}
            className={`rating-row ${selectedRow === index ? "focused" : ""}`}
            tabIndex={-1}
            ref={(el) => (rowRefs.current[index] = el)}
          >
            <span className="category-label">{cat}</span>
            <div className="emoji-bar">
              {emojis.map((emoji, i) => (
                <span
                  key={i}
                  className={`emoji-option ${
                    i + 1 === ratings[index] ? "selected" : ""
                  }`}
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Submit Button */}
        <div
          className={`submit-feedback ${selectedRow === categories.length ? "focused" : ""}`}
          tabIndex={-1}
          ref={(el) => (rowRefs.current[categories.length] = el)}
        >
          Submit Feedback
        </div>

        {/* Back to Main Page - now focusable and centered */}
        <div
          className={`centered-back-button ${selectedRow === categories.length + 1 ? "focused" : ""}`}
          tabIndex={-1}
          ref={(el) => (rowRefs.current[categories.length + 1] = el)}
        >
          <Link to="/" className="back-button-link">⬅ Back to Main Page</Link>
        </div>
      </div>
    </div>
  );
}
