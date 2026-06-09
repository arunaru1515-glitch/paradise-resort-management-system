import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🏨 Paradise Resort
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/rooms">Rooms</NavLink>
        <NavLink to="/bookings">Bookings</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <NavLink to="/booking-form" className="nav-btn">
        Book Now
      </NavLink>
    </nav>
  );
}

export default Navbar;