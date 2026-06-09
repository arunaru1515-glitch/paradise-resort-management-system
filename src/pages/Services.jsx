import "../services.css";
import { Link } from "react-router-dom";

function Services() {
  return (
    <div className="services-container">

      <div className="services-header">
        <h1>Our Premium Services</h1>

        <p>
          Experience exceptional hospitality and luxury amenities
          designed to make your stay unforgettable at Paradise Resort.
        </p>

        <div className="title-line"></div>
      </div>

      <div className="services-grid">

        {/* Infinity Pool */}
        <div className="service-card">
          <h3>🏊 Infinity Pool</h3>

          <p>
            Relax with breathtaking panoramic views from our
            luxury infinity pool.
          </p>

          <Link to="/pool">
            <button>View Details</button>
          </Link>
        </div>

        {/* Spa */}
        <div className="service-card">
          <h3>💆 Spa & Wellness</h3>

          <p>
            Rejuvenate your body and mind with premium
            wellness treatments.
          </p>

          <Link to="/spa">
            <button>View Details</button>
          </Link>
        </div>

        {/* Adventure */}
        <div className="service-card">
          <h3>🚤 Adventure Tours</h3>

          <p>
            Discover exciting outdoor activities and
            unforgettable adventures.
          </p>

          <Link to="/adventure">
            <button>View Details</button>
          </Link>
        </div>

        {/* Dining */}
        <div className="service-card">
          <h3>🍽 Fine Dining</h3>

          <p>
            Enjoy gourmet cuisine and world-class dining
            experiences prepared by expert chefs.
          </p>

          <button className="disabled-btn">
            Available At Resort
          </button>
        </div>

        {/* Transfer */}
        <div className="service-card">
          <h3>🚗 Airport Transfer</h3>

          <p>
            Comfortable and reliable transportation
            services for all our guests.
          </p>

          <button className="disabled-btn">
            Available At Resort
          </button>
        </div>

        {/* Concierge */}
        <div className="service-card">
          <h3>🛎 24/7 Concierge</h3>

          <p>
            Dedicated guest support available anytime
            during your stay.
          </p>

          <button className="disabled-btn">
            Available At Resort
          </button>
        </div>

      </div>

      <div className="contact-cta">
        <h2>Need Personalized Assistance?</h2>

        <p>
          Our hospitality team is available 24/7 to help
          plan your perfect stay at Paradise Resort.
        </p>

        <Link to="/contact">
          <button className="contact-btn">
            Contact Our Team
          </button>
        </Link>
      </div>

    </div>
  );
}

export default Services;