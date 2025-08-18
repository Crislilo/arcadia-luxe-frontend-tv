import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import background from "../assets/hotel-bg.jpg";
import "../styles/main.css";

export default function Housekeeping() {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [popup, setPopup] = useState(null);
  const [scheduleDate, setScheduleDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const tileRefs = useRef([]);
  const navigate = useNavigate();

  const options = [
    { title: "Quick Full Cleanup", description: "Send a housekeeper for a general tidy-up." },
    { title: "Partial Area Cleanup", description: "Only one area is messy? Request targeted cleaning." },
    { title: "Schedule Full Cleaning", description: "Choose a convenient time for your room to be cleaned." },
  ];

  const timeSlots = [
    "7:00 AM – 10:00 AM",
    "10:00 AM – 12:00 PM",
    "12:00 PM – 3:00 PM"
  ];

  useEffect(() => {
    const element = tileRefs.current[focusedIndex];
    if (element) {
      element.focus();
    }
  }, [focusedIndex]);

  const totalFocusable = options.length + timeSlots.length + 2; // 3 options + 3 timeSlots + request button + back button

  const handleKeyDown = (e) => {
    if (popup) {
      if (e.key === "Enter" || e.key === "Escape") {
        setPopup(null);
      }
      return;
    }

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      setFocusedIndex((prev) => (prev + 1) % totalFocusable);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      setFocusedIndex((prev) => (prev - 1 + totalFocusable) % totalFocusable);
    } else if (e.key === "Enter") {
      if (focusedIndex === 0 || focusedIndex === 1) {
        setPopup(`${options[focusedIndex].title} request received. A housekeeper is on the way.`);
      } else if (focusedIndex >= 3 && focusedIndex <= 5) {
        setSelectedSlot(timeSlots[focusedIndex - 3]);
      } else if (focusedIndex === 6) {
        if (scheduleDate && selectedSlot) {
          setPopup(`Scheduled: Housekeeper will arrive on ${scheduleDate} during ${selectedSlot}.`);
        } else {
          setPopup("Please select date and time block before scheduling.");
        }
      } else if (focusedIndex === 7) {
        navigate("/room-service");
      }
    }
  };

  const handlePopupClose = () => setPopup(null);

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  return (
    <div
      className="background-section"
      style={{ backgroundImage: `url(${background})` }}
      onKeyDown={handleKeyDown}
      tabIndex="0"
    >
      <div className="overlay">
        <img src={logo} alt="Hotel Logo" className="hotel-logo" />
        <h1 className="headline">Housekeeping Requests</h1>
        <p className="subtext">Choose a quick clean or schedule a visit at your convenience.</p>

        <div className="grid-container">
          {options.map((opt, index) => (
            <div
              key={index}
              className={`event-card ${(focusedIndex === index && index < 2) ? "focused" : ""}`}
              tabIndex={-1}
              ref={(el) => (tileRefs.current[index] = el)}
            >
              <div className="content">
                <h2>{opt.title}</h2>
                <p>{opt.description}</p>
                {index === 2 && (
                  <>
                    <div className="schedule-inputs">
                      <label>
                        Select Date:
                        <input
                          type="date"
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          min={getTodayDate()}
                          tabIndex={-1}
                        />
                      </label>

                      <div className="time-slots">
                        {timeSlots.map((slot, i) => (
                          <label
                            key={i}
                            className={`slot ${selectedSlot === slot ? "selected" : ""} ${focusedIndex === 3 + i ? "focused" : ""}`}
                            tabIndex={-1}
                            ref={(el) => (tileRefs.current[3 + i] = el)}
                          >
                            <input
                              type="radio"
                              name="timeSlot"
                              value={slot}
                              checked={selectedSlot === slot}
                              onChange={(e) => setSelectedSlot(e.target.value)}
                            />
                            {slot}
                          </label>
                        ))}
                      </div>
                      <p className="disclaimer">
                        Housekeeping requests can only be made between 7:00 AM and 3:00 PM. <br />
                        Requests made outside these hours will be scheduled for the next available day.
                      </p>

                      <button
                        className={`request-button ${focusedIndex === 6 ? "focused" : ""}`}
                        tabIndex={-1}
                        ref={(el) => (tileRefs.current[6] = el)}
                        onClick={() => {
                          if (scheduleDate && selectedSlot) {
                            setPopup(`Scheduled: Housekeeper will arrive on ${scheduleDate} during ${selectedSlot}.`);
                          } else {
                            setPopup("Please select date and time block before scheduling.");
                          }
                        }}
                      >
                        Request
                      </button>
                    </div>
                  </>
                )}
                {(index === 0 || index === 1) && (
                  <button
                    className="request-button"
                    onClick={() => setPopup(`${opt.title} request received. A housekeeper is on the way.`)}
                  >
                    Request
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <button
            className={`back-button ${focusedIndex === 7 ? "focused" : ""}`}
            ref={(el) => (tileRefs.current[7] = el)}
            onClick={() => navigate("/room-service")}
          >
            ⬅ Back to Room Service
          </button>
        </div>

        {popup && (
          <div className="popup">
            <div className="popup-content" tabIndex={0} ref={(el) => (tileRefs.current[8] = el)}>
              <p>{popup}</p>
              <button onClick={handlePopupClose} className="request-button">OK</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
