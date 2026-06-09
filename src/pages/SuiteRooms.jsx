import { Link } from "react-router-dom";
import "../suiteRooms.css";

import suite1 from "../assets/suite1.jpg";
import suite2 from "../assets/suite2.jpg";
import suite3 from "../assets/suite3.jpg";
import suite4 from "../assets/suite4.jpg";
import suite5 from "../assets/suite5.jpg";
import suite6 from "../assets/suite6.jpg";

function SuiteRooms() {
  const rooms = [
    {
      id: 201,
      image: suite1,
      price: "₹7,999",
      wifi: "Premium WiFi",
      balcony: "Private Balcony",
      breakfast: "Free Breakfast",
    },
    {
      id: 202,
      image: suite2,
      price: "₹8,499",
      wifi: "Premium WiFi",
      balcony: "Sea View Balcony",
      breakfast: "Free Breakfast",
    },
    {
      id: 203,
      image: suite3,
      price: "₹8,999",
      wifi: "Premium WiFi",
      balcony: "Garden View Balcony",
      breakfast: "Free Breakfast",
    },
    {
      id: 204,
      image: suite4,
      price: "₹9,499",
      wifi: "Premium WiFi",
      balcony: "Luxury Balcony",
      breakfast: "Free Breakfast",
    },
    {
      id: 205,
      image: suite5,
      price: "₹9,999",
      wifi: "Premium WiFi",
      balcony: "Pool View Balcony",
      breakfast: "Free Breakfast",
    },
    {
      id: 206,
      image: suite6,
      price: "₹10,499",
      wifi: "Premium WiFi",
      balcony: "Premium Balcony",
      breakfast: "Free Breakfast",
    },
  ];

  return (
    <div className="suite-container">
      <h1 className="suite-title">
        Suite Rooms
      </h1>

      <p className="suite-subtitle">
        Experience luxury, elegance and comfort
      </p>

      <div className="title-line"></div>

      <div className="suite-grid">
        {rooms.map((room) => (
          <div className="suite-card" key={room.id}>
            <img
              src={room.image}
              alt={`Suite Room ${room.id}`}
            />

            <div className="suite-content">
              <h2>
                Suite Room {room.id}
              </h2>

              <p className="suite-price">
                {room.price} / Night
              </p>

              <ul className="suite-features">
                <li>📶 {room.wifi}</li>
                <li>🌅 {room.balcony}</li>
                <li>🍽️ {room.breakfast}</li>
              </ul>

              <Link
                to="/booking-form"
                state={{
                  room: `Suite Room ${room.id}`,
                  price: room.price,
                }}
              >
                <button className="suite-btn">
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

export default SuiteRooms;