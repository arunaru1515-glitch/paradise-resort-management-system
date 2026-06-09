import "../spa.css";
import { Link } from "react-router-dom";
import spaImg from "../assets/spa.jpg";

function Spa() {
  return (
    <div className="spa-container">

      <div className="spa-hero">
        <img src={spaImg} alt="Spa" />

        <div className="spa-overlay">
          <h1>Spa & Wellness</h1>

          <p>
            Relax, rejuvenate and refresh your body with our premium spa treatments.
          </p>
        </div>
      </div>

      <div className="spa-content">

        <h2>Our Signature Treatments</h2>

        <div className="spa-cards">

          <div className="spa-card">
            <h3>Swedish Massage</h3>
            <p>Full body relaxation therapy.</p>
            <span>₹2,999</span>
          </div>

          <div className="spa-card">
            <h3>Deep Tissue Massage</h3>
            <p>Relieves muscle tension and stress.</p>
            <span>₹3,999</span>
          </div>

          <div className="spa-card">
            <h3>Aroma Therapy</h3>
            <p>Essential oils for complete wellness.</p>
            <span>₹4,999</span>
          </div>

        </div>

        <div className="benefits">
          <h2>Benefits</h2>

          <ul>
            <li>✓ Stress Relief</li>
            <li>✓ Better Sleep</li>
            <li>✓ Muscle Recovery</li>
            <li>✓ Mental Relaxation</li>
          </ul>
        </div>

        <Link to="/services">
          <button className="spa-btn">
            Explore Wellness Packages
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Spa;