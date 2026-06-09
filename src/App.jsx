import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import DeluxeRooms from "./pages/DeluxeRooms";
import SuiteRooms from "./pages/SuiteRooms";
import LuxuryRooms from "./pages/LuxuryRooms";

import BookingForm from "./pages/BookingForm";
import Bookings from "./pages/Bookings";

import Services from "./pages/Services";
import Spa from "./pages/Spa";
import Pool from "./pages/Pool";
import Adventure from "./pages/Adventure";

import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/rooms" element={<Rooms />} />
        <Route path="/deluxe-rooms" element={<DeluxeRooms />} />
        <Route path="/suite-rooms" element={<SuiteRooms />} />
        <Route path="/luxury-rooms" element={<LuxuryRooms />} />

        <Route path="/booking-form" element={<BookingForm />} />
        <Route path="/bookings" element={<Bookings />} />

        <Route path="/services" element={<Services />} />
        <Route path="/spa" element={<Spa />} />
        <Route path="/pool" element={<Pool />} />
        <Route path="/adventure" element={<Adventure />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;