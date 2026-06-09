import { useState } from "react";
import { useLocation } from "react-router-dom";
import "../bookingForm.css";

function BookingForm() {
  const location = useLocation();

  const autoRoom = location.state?.room || "";
  const autoPrice = location.state?.price || "";

  const [name, setName] = useState("");
  const [members, setMembers] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [room, setRoom] = useState(autoRoom);
  const [price, setPrice] = useState(autoPrice);

  const roomPrices = {
    "Deluxe Room": [
      "₹4,999",
      "₹5,999",
      "₹6,999",
      "₹7,999",
    ],

    "Suite Room": [
      "₹7,999",
      "₹8,999",
      "₹9,999",
      "₹10,999",
    ],

    "Luxury Villa": [
      "₹11,999",
      "₹12,999",
      "₹14,999",
      "₹16,999",
    ],
  };

  const handleRoomChange = (e) => {
    setRoom(e.target.value);
    setPrice("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingData = {
      name,
      room,
      price,
      members,
      checkIn,
      checkOut,
    };

    const existingBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    existingBookings.push(bookingData);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existingBookings)
    );

    alert("Booking Successful!");

    setName("");
    setMembers(1);
    setCheckIn("");
    setCheckOut("");
  };

  return (
    <div className="booking-form-container">
      <div className="booking-card">

        <h1>Reserve Your Day</h1>

        <p className="booking-subtitle">
          Experience Luxury Stay at Paradise Resort
        </p>

        <form onSubmit={handleSubmit}>

          <label>Guest Name</label>
          <input
            type="text"
            placeholder="Enter Guest Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Room Type</label>

          {autoRoom ? (
            <input
              type="text"
              value={room}
              readOnly
            />
          ) : (
            <select
              value={room}
              onChange={handleRoomChange}
              required
            >
              <option value="">
                Select Room Type
              </option>

              <option value="Deluxe Room">
                Deluxe Room
              </option>

              <option value="Suite Room">
                Suite Room
              </option>

              <option value="Luxury Villa">
                Luxury Villa
              </option>
            </select>
          )}

          <label>Price Per Night</label>

          {autoPrice ? (
            <input
              type="text"
              value={price}
              readOnly
            />
          ) : (
            <select
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            >
              <option value="">
                Select Price
              </option>

              {room &&
                roomPrices[room]?.map((item, index) => (
                  <option
                    key={index}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
            </select>
          )}

          <div className="booking-row">

            <div>
              <label>Guests</label>
              <input
                type="number"
                min="1"
                max="10"
                value={members}
                onChange={(e) =>
                  setMembers(e.target.value)
                }
              />
            </div>

            <div>
              <label>Check-In</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) =>
                  setCheckIn(e.target.value)
                }
                required
              />
            </div>

          </div>

          <label>Check-Out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) =>
              setCheckOut(e.target.value)
            }
            required
          />

          <div className="amenities">
            <h3>Included Amenities</h3>

            <p>✓ Complimentary Breakfast</p>
            <p>✓ Free High-Speed WiFi</p>
            <p>✓ Swimming Pool Access</p>
            <p>✓ 24/7 Room Service</p>
            <p>✓ Free Parking</p>
          </div>

          <button type="submit">
            Confirm Booking
          </button>

        </form>

      </div>
    </div>
  );
}

export default BookingForm;