import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
//import bg from "../assets/hotel-bg.jpg";
import pic from "../assets/wedding.jpg";
import pic1 from "../assets/room.webp";
import pic2 from "../assets/bounce.webp";
import pic3 from "../assets/gym.jpg";
import pic4 from "../assets/Mall.jpg";
import pic5 from "../assets/dish.jpg";
import pic6 from "../assets/cocktails.png";
import pic7 from "../assets/excursion.png";
import pic8 from "../assets/vip.jpeg";
import "../styles/main.css";

const sampleGallery = [
  {
    title: "Luxury Ballroom Wedding",
    image: pic,
    description: "A beautiful wedding ceremony held at our luxury ballroom.",
  },
  {
    title: "Step into our fitness center",
    image: pic3,
    description: "Explore our state-of-the-art gym facilities.",
  },
  {
    title: "Residency Room Viewing",
    image: pic1,
    description: "Tour our luxurious suites and ambient interiors.",
  },
  {
    title: "Kids Play Zone – Now Open",
    image: pic2,
    description: "New safe fun area for children in the Mall.",
  },
  {
    title: "Broadwalk Mall Directory",
    image: pic4,
    description: "View our exclusive shops and boutiques.",
  },
  {
    title: "Scenic Park Excursions",
    image: pic7,
    description: "Join our daily rides to national parks and nature trails.",
  },
  {
    title: "Secure Guest Parking",
    image: pic8,
    description: "Learn about valet and VIP-parking options.",
  },
  {
    title: "Fine Dining Highlights",
    image: pic5,
    description: "Indulge in gourmet dishes from our award-winning chefs.",
  },
  {
    title: "Signature Cocktails & the Minibar",
    image: pic6,
    description: "Sip curated cocktails at our scenic rooftop lounge.",
  },
];

export default function GalleryEventsPage() {
  const [events] = useState(sampleGallery);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const cardRefs = useRef([]);
  const totalItems = events.length + 1; // +1 for Back Button




  useEffect(() => {
    cardRefs.current[focusedIndex]?.focus();
  }, [focusedIndex]);

  const handleKeyDown = (e) => {
const cols = 3;


  switch (e.key) {
    case "ArrowRight":
      setFocusedIndex((prev) => (prev + 1) % totalItems);
      break;
    case "ArrowLeft":
      setFocusedIndex((prev) => (prev - 1 + totalItems) % totalItems);
      break;
    case "ArrowDown": {
      const nextIndex = focusedIndex + cols;
      if (nextIndex < totalItems) setFocusedIndex(nextIndex);
      else setFocusedIndex(totalItems - 1); // focus Back Button if overflows
      break;
    }
    case "ArrowUp": {
      const prevIndex = focusedIndex - cols;
      if (prevIndex >= 0) setFocusedIndex(prevIndex);
      break;
    }
    case "Enter":
      cardRefs.current[focusedIndex]?.click();
      break;
    default:
      break;
  }
};


  return (
    <div
      className="background-section"
      //style={{ backgroundImage: `url(${bg})` }}
      onKeyDown={handleKeyDown}
      tabIndex="0"
    >
      <div className="overlay">
        <img src={logo} alt="Hotel Logo" className="hotel-logo" />
        <h1 className="headline">Events, Gallery & Lifestyle</h1>
        <p className="subtext">
          Discover experiences happening now at Broadwalk Residency – from fine
          dining and entertainment to exclusive mall events.
        </p>

        <div className="grid-container">
          {events.map((event, idx) => (
            <div
              key={idx}
              className={`event-card ${focusedIndex === idx ? "focused" : ""}`}
              tabIndex={-1}
              ref={(el) => (cardRefs.current[idx] = el)}
            >
              <img src={event.image} alt={event.title} />
              <div className="content">
                <h2>{event.title}</h2>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
  <Link
    to="/"
    className={`back-button ${focusedIndex === events.length ? "focused" : ""}`}
    tabIndex={-1}
    ref={(el) => (cardRefs.current[events.length] = el)}
  >
    ⬅ Back to Main Page
  </Link>
</div>

      </div>
    </div>
  );
}
