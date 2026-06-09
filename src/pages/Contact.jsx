import "../contact.css";
import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingMessages =
      JSON.parse(localStorage.getItem("contactMessages")) || [];

    existingMessages.push(formData);

    localStorage.setItem(
      "contactMessages",
      JSON.stringify(existingMessages)
    );

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-container">

      <div className="contact-header">

        <h1>Contact Paradise Resort</h1>

        <p>
          We're here to assist you with reservations,
          luxury stays, special requests and resort inquiries.
        </p>

        <div className="title-line"></div>

      </div>

      <div className="contact-grid">

        <div className="contact-info">

          <div className="info-card">
            <h3>📧 Email Us</h3>
            <p>reservations@paradiseresort.com</p>
          </div>

          <div className="info-card">
            <h3>📞 Call Us</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-card">
            <h3>📍 Resort Location</h3>
            <p>Paradise Resort, Ooty, Tamil Nadu, India</p>
          </div>

          <div className="info-card">
            <h3>🕒 Working Hours</h3>
            <p>24 Hours / 7 Days Guest Support</p>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <h2>Send Us A Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

      <div className="contact-footer">

        <h2>Ready For Your Luxury Getaway?</h2>

        <p>
          Let Paradise Resort create unforgettable memories
          for you and your family.
        </p>

      </div>

    </div>
  );
}

export default Contact;