import "../rooms.css";
import { Link } from "react-router-dom";

import deluxeRoom from "../assets/deluxe-room.jpg";
import suiteRoom from "../assets/suite-room.jpg";
import villaRoom from "../assets/villa-room.jpg";

function Rooms() {
  return (
    <div className="rooms-container">
      <h1 className="rooms-title">Choose Room Category</h1>

      <p className="rooms-subtitle">
        Select your preferred room category and explore available rooms.
      </p>

      <div className="rooms-grid">

        {/* Deluxe Rooms */}
        <div className="room-card">
          <img src={deluxeRoom} alt="Deluxe Rooms" />

          <h2>Deluxe Rooms</h2>

          <Link to="/deluxe-rooms">
            <button>Explore Rooms</button>
          </Link>
        </div>

        {/* Suite Rooms */}
        <div className="room-card">
          <img src={suiteRoom} alt="Suite Rooms" />

          <h2>Suite Rooms</h2>

          <Link to="/suite-rooms">
            <button>Explore Rooms</button>
          </Link>
        </div>

        {/* Luxury Villas */}
        <div className="room-card">
          <img src={villaRoom} alt="Luxury Villas" />

          <h2>Luxury Villas</h2>

          <Link to="/luxury-rooms">
            <button>Explore Rooms</button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Rooms;