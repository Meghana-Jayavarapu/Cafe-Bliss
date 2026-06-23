import { useState } from "react";

function Reservation() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    datetime: "",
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

    alert(
      `Table Reserved Successfully!\n\nName: ${formData.name}`
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      datetime: "",
      message: ""
    });
  };

  return (
    <section id="reservation" className="reservation-section">

      <h2>Reserve Your Table</h2>

      <form
        className="reservation-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="datetime-local"
          name="datetime"
          value={formData.datetime}
          onChange={handleChange}
          required
        />

        <textarea
          rows="5"
          name="message"
          placeholder="Special Request"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">
          Book Table
        </button>

      </form>

    </section>
  );
}

export default Reservation;