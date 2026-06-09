import "../pool.css";
import { Link } from "react-router-dom";
import poolImg from "../assets/pool.jpg";

function Pool() {
  return (
    <div className="pool-container">

      <div className="pool-hero">
        <img src={poolImg} alt="Infinity Pool" />

        <div className="pool-overlay">
          <h1>Infinity Pool Experience</h1>

          <p>
            Relax and unwind in our breathtaking infinity pool with panoramic resort views.
          </p>
        </div>
      </div>

      <div className="pool-content">

        <h2>Pool Highlights</h2>

        <div className="pool-cards">

          <div className="pool-card">
            <h3>🏊 Infinity Pool</h3>
            <p>Stunning pool with scenic views.</p>
            <span>Included</span>
          </div>

          <div className="pool-card">
            <h3>🍹 Poolside Lounge</h3>
            <p>Enjoy refreshing drinks and snacks.</p>
            <span>Available</span>
          </div>

          <div className="pool-card">
            <h3>🌅 Sunset Experience</h3>
            <p>Beautiful evening pool atmosphere.</p>
            <span>Premium</span>
          </div>

        </div>

        <div className="pool-benefits">
          <h2>Why Guests Love Our Pool</h2>

          <ul>
            <li>✓ Panoramic Resort Views</li>
            <li>✓ Family Friendly Environment</li>
            <li>✓ Poolside Refreshments</li>
            <li>✓ Relaxing Luxury Experience</li>
          </ul>
        </div>

        <Link to="/services">
          <button className="pool-btn">
            Explore Pool Facilities
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Pool;