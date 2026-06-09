import { Link } from "react-router-dom";
import "../deluxeRooms.css";

import deluxe1 from "../assets/deluxe1.jpg";
import deluxe2 from "../assets/deluxe2.jpg";
import deluxe3 from "../assets/deluxe3.jpg";
import deluxe4 from "../assets/deluxe4.jpg";
import deluxe5 from "../assets/deluxe5.jpg";
import deluxe6 from "../assets/deluxe6.jpg";

function DeluxeRooms() {
  const rooms = [
    {
      id: 101,
      image: deluxe1,
      price: "₹4,999",
      wifi: "Free WiFi",
      ac: "Air Conditioned",
      view: "City View",
    },
    {
      id: 102,
      image: deluxe2,
      price: "₹5,499",
      wifi: "Free WiFi",
      ac: "Air Conditioned",
      view: "Pool View",
    },
    {
      id: 103,
      image: deluxe3,
      price: "₹5,999",
      wifi: "Free WiFi",
      ac: "Air Conditioned",
      view: "Garden View",
    },
    {
      id: 104,
      image: deluxe4,
      price: "₹6,499",
      wifi: "Free WiFi",
      ac: "Air Conditioned",
      view: "Resort View",
    },
    {
      id: 105,
      image: deluxe5,
      price: "₹6,999",
      wifi: "Free WiFi",
      ac: "Air Conditioned",
      view: "Premium View",
    },
    {
      id: 106,
      image: deluxe6,
      price: "₹7,499",
      wifi: "Free WiFi",
      ac: "Air Conditioned",
      view: "Luxury View",
    },
  ];

  return (
    <div className="deluxe-container">
      <h1 className="deluxe-title">Deluxe Rooms</h1>

      <p className="deluxe-subtitle">
        Luxury comfort with premium facilities
      </p>

      <div className="title-line"></div>

      <div className="deluxe-grid">
        {rooms.map((room) => (
          <div className="deluxe-card" key={room.id}>
            <img src={room.image} alt={`Room ${room.id}`} />

            <div className="deluxe-content">
              <h2>Deluxe Room {room.id}</h2>

              <p className="deluxe-price">
                {room.price} / Night
              </p>

              <ul className="deluxe-features">
                <li>📶 {room.wifi}</li>
                <li>❄️ {room.ac}</li>
                <li>🌅 {room.view}</li>
              </ul>

              <Link
                to="/booking-form"
                state={{
                  room: `Deluxe Room ${room.id}`,
                  price: room.price,
                }}
              >
                <button className="deluxe-btn">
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

export default DeluxeRooms;