import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        🏨 Paradise Resort
      </div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/rooms" onClick={() => setMenuOpen(false)}>
          Rooms
        </NavLink>

        <NavLink to="/bookings" onClick={() => setMenuOpen(false)}>
          Bookings
        </NavLink>

        <NavLink to="/services" onClick={() => setMenuOpen(false)}>
          Services
        </NavLink>

        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </NavLink>

        <NavLink
          to="/booking-form"
          className="nav-btn mobile-btn"
          onClick={() => setMenuOpen(false)}
        >
          Book Now
        </NavLink>
      </div>

      <NavLink
        to="/booking-form"
        className="nav-btn desktop-btn"
      >
        Book Now
      </NavLink>

    </nav>
  );
}

export default Navbar;