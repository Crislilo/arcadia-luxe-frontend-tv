import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function NavigationMenu() {
  return (
    <div className="fixed top-0 left-0 w-full flex justify-between items-center p-4 bg-black bg-opacity-40 z-50">
      <img src={logo} alt="Hotel Logo" className="w-20 opacity-80" />
      <div className="space-x-3 text-white text-sm sm:text-lg">
        <Link to="/" className="hover:underline">Welcome</Link>
        <Link to="/room-service" className="hover:underline">Room Service</Link>
        <Link to="/gallery-events" className="hover:underline">Gallery & Events</Link>
        <Link to="/language" className="hover:underline">Language</Link>
        <Link to="/feedback" className="hover:underline">Feedback</Link>
        <Link to="/emergency" className="hover:underline">Emergency Info</Link>
      </div>
    </div>
  );
}
