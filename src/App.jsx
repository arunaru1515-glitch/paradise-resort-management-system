import "./App.css";
import BookingForm from "./pages/BookingForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import DeluxeRooms from "./pages/DeluxeRooms";
import SuiteRooms from "./pages/SuiteRooms";
import LuxuryRooms from "./pages/LuxuryRooms";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Spa from "./pages/Spa";
import Pool from "./pages/Pool";
import Adventure from "./pages/Adventure";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/deluxe-rooms" element={<DeluxeRooms />} />
        <Route path="/suite-rooms" element={<SuiteRooms />} />
        <Route path="/luxury-rooms" element={<LuxuryRooms />} />
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/booking-form" element={<BookingForm />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/spa" element={<Spa />} />
        <Route path="/pool" element={<Pool />} />
        <Route path="/adventure" element={<Adventure />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;