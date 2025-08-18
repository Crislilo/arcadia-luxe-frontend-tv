import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import all your custom pages
import WelcomeScreen from "./pages/WelcomeScreen";
import RoomService from "./pages/RoomService";
import GalleryEventsPage from "./pages/GalleryEventsPage";
import LanguageSelector from "./pages/LanguageSelector";
import RoomFeedback from "./pages/RoomFeedback";
import EmergencyInfo from "./pages/EmergencyInfo";
import CafesAndRestaurants from "./pages/CafesAndRestaurants";
import SweetPiliPiliMenu from "./pages/SweetPiliPiliMenu";
import BroCafeMenu from "./pages/BroCafeMenu";
import HashmisDishesMenu from "./pages/HashmiDishesMenu";
import PablosMexicanMenu from "./pages/PablosMexicanMenu";
import TomocaCoffeeMenu from "./pages/TomocaCoffeeMenu";
import BlackOliveMenu from "./pages/BlackOliveMenu";
import Housekeeping from "./pages/Housekeeping";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/room-service" element={<RoomService />} />
        <Route path="/gallery" element={<GalleryEventsPage />} />
        <Route path="/language" element={<LanguageSelector />} />
        <Route path="/feedback" element={<RoomFeedback />} />
        <Route path="/emergency" element={<EmergencyInfo />} />
        <Route path="/cafes-and-restaurants" element={<CafesAndRestaurants />} />
        <Route path="/restaurant-menu/sweet-pilipili" element={<SweetPiliPiliMenu />} />
        <Route path="/restaurant-menu/bro-cafe" element={<BroCafeMenu />} />
        <Route path="/restaurant-menu/hashmis-dishes" element={<HashmisDishesMenu />} />
        <Route path="/restaurant-menu/pablos-mexican-food-house" element={<PablosMexicanMenu />} />
        <Route path="/restaurant-menu/tomoca-coffee-kenya" element={<TomocaCoffeeMenu />} />
        <Route path="/restaurant-menu/black-olive" element={<BlackOliveMenu />} />
        <Route path="/housekeeping" element={<Housekeeping />} />
      </Routes>
    </Router>
  );
}

export default App;
