import { Link } from "react-router-dom";

import luxuryImg from "../assets/villa-room.jpg";
import poolImg from "../assets/pool.jpg";
import spaImg from "../assets/spa.jpg";
import adventureImg from "../assets/adventure.jpg";

function ResortHighlights() {
  return (
    <section className="highlights-section">

      <h2 className="highlights-title">
        Signature Experiences at Paradise Resort
      </h2>

      <div className="title-line"></div>

      <div className="highlights-grid">

        {/* Premium Villa Suite */}
        <Link to="/luxury-rooms" className="service-card">
          <img
            src={luxuryImg}
            alt="Premium Villa Suite"
          />

          <h3>🏨 Premium Villa Suite</h3>

          <p>
            Experience luxury accommodation with
            world-class comfort and stunning views.
          </p>
        </Link>

        {/* Infinity Pool */}
        <Link to="/pool" className="service-card">
          <img
            src={poolImg}
            alt="Infinity Pool"
          />

          <h3>🏊 Infinity Pool</h3>

          <p>
            Relax and enjoy breathtaking resort
            views from our infinity pool.
          </p>
        </Link>

        {/* Spa */}
        <Link to="/spa" className="service-card">
          <img
            src={spaImg}
            alt="Spa & Wellness"
          />

          <h3>💆 Spa & Wellness</h3>

          <p>
            Refresh your mind and body with
            premium wellness treatments.
          </p>
        </Link>

        {/* Adventure */}
        <Link to="/adventure" className="service-card">
          <img
            src={adventureImg}
            alt="Adventure Tours"
          />

          <h3>🚤 Adventure Tours</h3>

          <p>
            Discover exciting outdoor activities
            and unforgettable adventures.
          </p>
        </Link>

      </div>

    </section>
  );
}

export default ResortHighlights;