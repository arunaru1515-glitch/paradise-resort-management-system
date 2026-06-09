import hero from "../assets/luxury-resort.jpg";
import "../home.css";
import { Link } from "react-router-dom";

import roomImg from "../assets/room.jpg";
import poolImg from "../assets/pool.jpg";
import spaImg from "../assets/spa.jpg";
import adventureImg from "../assets/adventure.jpg";

function Home() {
  return (
    <>
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="overlay">
          <h1>Paradise Resort</h1>

          <p className="tagline">
            Luxury • Comfort • Adventure
          </p>

          <h2>Escape Into Paradise</h2>

          <p className="description">
            Experience world-class hospitality, luxury rooms, spa treatments,
            swimming pools and unforgettable adventures.
          </p>

          <div className="btn-group">
            <Link to="/booking-form">
              <button className="book-btn">Book Your Stay</button>
            </Link>

            <Link to="/rooms">
              <button className="explore-btn">Explore Rooms</button>
            </Link>
          </div>
        </div>
      </div>

      <section className="features">
        <h2>Why Choose Paradise Resort?</h2>

        <div className="feature-cards">

          <Link to="/rooms" className="card">
            <img
              src={roomImg}
              alt="Luxury Room"
              className="card-img"
            />
            <h3>🏨 Premium Villa Suite</h3>
          </Link>

          <Link to="/pool" className="card">
            <img
              src={poolImg}
              alt="Infinity Pool"
              className="card-img"
            />
            <h3>🏊 Infinity Pool</h3>
          </Link>

          <Link to="/spa" className="card">
            <img
              src={spaImg}
              alt="Spa"
              className="card-img"
            />
            <h3>💆 Spa & Wellness</h3>
          </Link>

          <Link to="/adventure" className="card">
            <img
              src={adventureImg}
              alt="Adventure"
              className="card-img"
            />
            <h3>🚤 Adventure Tours</h3>
          </Link>

        </div>
      </section>
    </>
  );
}

export default Home;