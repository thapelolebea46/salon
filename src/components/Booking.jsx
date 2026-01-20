import { useState } from "react";
import "./Booking.scss";

const services = [
  "Braids",
  "Nails",
  "Makeup",
  "Frontal Hair Installation",
  "Dreadlocks"
];

const Booking = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    service: "",
    date: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBooking = () => {
    const { fullName, phone, service, date } = formData;

    if (!fullName || !phone || !service || !date) {
      alert("Please complete all fields");
      return;
    }

    const message = `
Hello, I would like to make a salon booking.

👤 Name: ${fullName}
📞 Contact: ${phone}
💄 Service: ${service}
📅 Preferred Date: ${date}

Thank you.
    `;

    const whatsappNumber = "27700000000"; // replace with your salon number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="booking">
      <h1>Book an Appointment</h1>
      <p>Fill in your details and proceed to WhatsApp booking</p>

      <div className="booking__form">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Contact Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
        >
          <option value="">Select Service</option>
          {services.map((service, index) => (
            <option key={index} value={service}>
              {service}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button onClick={handleBooking}>Proceed to Booking</button>
      </div>
    </section>
  );
};

export default Booking;
