import { useEffect, useState } from "react";
import "../bookings.css";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [roomFilter, setRoomFilter] =
    useState("All");

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setBookings(data);
  }, []);

  const deleteBooking = (index) => {
    const updatedBookings = bookings.filter(
      (_, i) => i !== index
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );
  };

  const clearAllBookings = () => {
    localStorage.removeItem("bookings");
    setBookings([]);
  };

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.name
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (roomFilter === "All" ||
        booking.room.includes(roomFilter))
  );

  const totalRevenue = filteredBookings.reduce(
    (total, booking) => {
      const price = Number(
        booking.price
          ?.replace("₹", "")
          .replace(/,/g, "")
          .split(" ")[0]
      );

      return total + price;
    },
    0
  );

  const totalGuests = filteredBookings.reduce(
    (total, booking) =>
      total + Number(booking.members || 0),
    0
  );

  return (
    <div className="bookings-container">

      <h1>Paradise Resort Reservations</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Bookings</h3>
          <p>{filteredBookings.length}</p>
        </div>

        <div className="card">
          <h3>Total Revenue</h3>
          <p>
            ₹{totalRevenue.toLocaleString()}
          </p>
        </div>

        <div className="card">
          <h3>Total Guests</h3>
          <p>{totalGuests}</p>
        </div>

      </div>

      <div className="filter-section">

        <input
          type="text"
          placeholder="Search Guest Name..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={roomFilter}
          onChange={(e) =>
            setRoomFilter(e.target.value)
          }
        >
          <option value="All">
            All Rooms
          </option>

          <option value="Deluxe">
            Deluxe Room
          </option>

          <option value="Suite">
            Suite Room
          </option>

          <option value="Luxury">
            Luxury Villa
          </option>

        </select>

      </div>

      {bookings.length > 0 && (
        <button
          onClick={clearAllBookings}
          className="clear-btn"
        >
          Clear All Bookings
        </button>
      )}

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Room</th>
            <th>Price</th>
            <th>Guests</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredBookings.length === 0 ? (
            <tr>
              <td colSpan="7">
                No Bookings Found
              </td>
            </tr>
          ) : (
            filteredBookings.map(
              (booking, index) => (
                <tr key={index}>

                  <td>{booking.name}</td>

                  <td>{booking.room}</td>

                  <td>{booking.price}</td>

                  <td>
                    {booking.members}
                  </td>

                  <td>
                    {booking.checkIn}
                  </td>

                  <td>
                    {booking.checkOut}
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteBooking(index)
                      }
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              )
            )
          )}

        </tbody>

      </table>

    </div>
  );
}

export default Bookings;