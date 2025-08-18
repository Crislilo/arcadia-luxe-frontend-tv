import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomeScreen from "./pages/WelcomeScreen";
import RoomService from "./pages/RoomService";
import GalleryEventsPage from "./pages/GalleryEventsPage";
import LanguageSelector from "./pages/LanguageSelector";
import RoomFeedback from "./pages/RoomFeedback";
import EmergencyInfo from "./pages/EmergencyInfo";
import CafesAndRestaurants from './pages/RoomService/CafesAndRestaurants';
import RestaurantMenu from './pages/RoomService/RestaurantMenu';


export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/room-service" element={<RoomService />} />
        <Route path="/gallery-events" element={<GalleryEventsPage />} />
        <Route path="/language" element={<LanguageSelector />} />
        <Route path="/feedback" element={<RoomFeedback />} />
        <Route path="/emergency-info" element={<EmergencyInfo />} />
        <Route path="/cafes-and-restaurants" element={<CafesAndRestaurants />} />
        <Route path="/restaurant-menu" element={<RestaurantMenu />} />

      </Routes>
    </Router>
  );
}
