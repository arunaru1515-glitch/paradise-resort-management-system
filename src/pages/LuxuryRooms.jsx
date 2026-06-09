import { Link } from "react-router-dom";
import "../luxuryRooms.css";

import luxury1 from "../assets/luxury1.jpg";
import luxury2 from "../assets/luxury2.jpg";
import luxury3 from "../assets/luxury3.jpg";
import luxury4 from "../assets/luxury4.jpg";
import luxury5 from "../assets/luxury5.jpg";
import luxury6 from "../assets/luxury6.jpg";

function LuxuryRooms() {

  const rooms = [
    {
      id: 301,
      image: luxury1,
      price: "₹11,999",
      pool: "Private Pool",
      view: "Ocean View",
      service: "Butler Service",
    },
    {
      id: 302,
      image: luxury2,
      price: "₹12,999",
      pool: "Infinity Pool",
      view: "Beach View",
      service: "Butler Service",
    },
    {
      id: 303,
      image: luxury3,
      price: "₹13,999",
      pool: "Private Pool",
      view: "Mountain View",
      service: "Premium Service",
    },
    {
      id: 304,
      image: luxury4,
      price: "₹14,999",
      pool: "Infinity Pool",
      view: "Sea View",
      service: "VIP Service",
    },
    {
      id: 305,
      image: luxury5,
      price: "₹15,999",
      pool: "Private Pool",
      view: "Luxury View",
      service: "VIP Service",
    },
    {
      id: 306,
      image: luxury6,
      price: "₹16,999",
      pool: "Infinity Pool",
      view: "Premium Ocean View",
      service: "Royal Service",
    },
  ];

  return (
    <div className="luxury-container">

      <h1 className="luxury-title">
        Luxury Villas
      </h1>

      <p className="luxury-subtitle">
        Experience ultimate luxury and world-class hospitality
      </p>

      <div className="title-line"></div>

      <div className="luxury-grid">

        {rooms.map((room) => (

          <div className="luxury-card" key={room.id}>

            <img
              src={room.image}
              alt={`Luxury Villa ${room.id}`}
            />

            <div className="luxury-content">

              <h2>
                Luxury Villa {room.id}
              </h2>

              <p className="luxury-price">
                {room.price} / Night
              </p>

              <ul className="luxury-features">
                <li>🏊 {room.pool}</li>
                <li>🌊 {room.view}</li>
                <li>👑 {room.service}</li>
              </ul>

              <Link
                to="/booking-form"
                state={{
                  room: `Luxury Villa ${room.id}`,
                  price: room.price,
                }}
              >
                <button className="luxury-btn">
                  Book Now
                </button>
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default LuxuryRooms;