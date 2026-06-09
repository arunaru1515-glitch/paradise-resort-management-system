import "../adventure.css";
import { Link } from "react-router-dom";
import adventureImg from "../assets/adventure.jpg";

function Adventure() {
  return (
    <div className="adventure-container">

      <div className="adventure-hero">
        <img src={adventureImg} alt="Adventure Tours" />

        <div className="adventure-overlay">
          <h1>Adventure Experiences</h1>

          <p>
            Discover thrilling outdoor activities and unforgettable adventures.
          </p>
        </div>
      </div>

      <div className="adventure-content">

        <h2>Popular Activities</h2>

        <div className="adventure-cards">

          <div className="adventure-card">
            <h3>🚤 Speed Boating</h3>
            <p>Enjoy exciting high-speed boating experiences.</p>
            <span>₹2,499</span>
          </div>

          <div className="adventure-card">
            <h3>🏞️ Nature Trekking</h3>
            <p>Explore scenic trails with expert guides.</p>
            <span>₹1,999</span>
          </div>

          <div className="adventure-card">
            <h3>🌊 Water Sports</h3>
            <p>Jet Ski, Kayaking and more exciting activities.</p>
            <span>₹3,499</span>
          </div>

        </div>

        <div className="adventure-benefits">
          <h2>Why Choose Our Adventures?</h2>

          <ul>
            <li>✓ Certified Guides</li>
            <li>✓ Safety Equipment Included</li>
            <li>✓ Family Friendly Activities</li>
            <li>✓ Memorable Outdoor Experiences</li>
          </ul>
        </div>

        <Link to="/services">
          <button className="adventure-btn">
            Explore Adventure Packages
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Adventure;