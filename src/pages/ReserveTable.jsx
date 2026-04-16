import React from "react";
import "./reservetable.css";

const ReservePage = () => {
  return (
    <section className="reserve-page">

      <div className="reserve-container">

        {/* Left Luxury Image */}
        <div className="reserve-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
            alt="Fine dining table"
          />
        </div>

        {/* Right Form */}
        <div className="reserve-form-wrapper">

          <h1>Reserve Your Table</h1>
          <p className="reserve-subtitle">
            Experience elegance. Book your moment.
          </p>

          <form className="reserve-form">

            <div className="input-group">
              <input type="text" required />
              <label>Full Name</label>
            </div>

            <div className="input-group">
              <input type="email" required />
              <label>Email Address</label>
            </div>

            <div className="input-group">
              <input type="tel" required />
              <label>Phone Number</label>
            </div>

            <div className="row">
              <div className="input-group">
                <input type="date" required />
                <label className="static">Date</label>
              </div>

              <div className="input-group">
                <input type="time" required />
                <label className="static">Time</label>
              </div>
            </div>

            <div className="input-group">
              <input type="number" min="1" required />
              <label>Guests</label>
            </div>

            <div className="input-group">
              <textarea required></textarea>
              <label>Special Request</label>
            </div>

            <button type="submit" className="reserve-btn">
              Confirm Reservation
            </button>

          </form>
        </div>

      </div>

    </section>
  );
};

export default ReservePage;