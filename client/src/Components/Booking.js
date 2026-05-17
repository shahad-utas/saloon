import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { createBooking } from "../Features/BookingSlice";
import { getServices } from "../Features/ServiceSlice";

const Booking = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.users.user);
  const { services } = useSelector((state) => state.services);
  const { isLoading } = useSelector((state) => state.bookings);

  const serviceFromPage = location.state?.service || location.state || null;
  const [selectedService, setSelectedService] = useState(serviceFromPage);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    dispatch(getServices());
  }, [dispatch]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!user) {
      navigate("/login");
      return;
    }

    if (!selectedService || !date || !time) {
      setErrorMsg("Please fill all fields");
      return;
    }

    const bookingData = {
      userId: user._id,
      username: user.username || user.name,
      email: user.email,
      serviceId: selectedService._id,
      serviceName: selectedService.name,
      price: selectedService.price,
      date,
      time,
      status: "Pending",
    };

    try {
      await dispatch(createBooking(bookingData)).unwrap();
      navigate("/appointments");
    } catch (error) {
      setErrorMsg(error?.error || "Booking failed");
    }
  };

  return (
    <div className="booking-page">
      <section className="booking-layout">
        <div className="section-card booking-summary">
          <div className="page-eyebrow">Reservation details</div>
          <h2 className="mt-3 mb-2">Book your salon appointment</h2>
          <p className="text-muted mb-0">
            Pick your favorite service, reserve your preferred date and time,
            and we will save it to your personal appointments list.
          </p>

          <div className="summary-box">
            <div className="badge-soft mb-3">Selected service</div>
            <h4>{selectedService?.name || "Choose from the list"}</h4>
            <p className="text-muted mb-1">
              {selectedService ? `${selectedService.price} OMR` : "Service will appear here"}
            </p>
            <ul className="mb-0">
              <li>Clean and simple salon reservation flow</li>
              <li>View and edit bookings from your profile</li>
              <li>Perfect for a premium women’s salon experience</li>
            </ul>
          </div>
        </div>

        <div className="section-card booking-form-card">
          <div className="page-header mb-4">
            <div className="page-eyebrow">Step 1</div>
            <h3 className="mt-3 mb-2">Choose a service and reserve your slot</h3>
            <p className="text-muted mb-0">
              The form below lets you create your booking in just a few clicks.
            </p>
          </div>

          {errorMsg && <p className="text-danger small mb-3">{errorMsg}</p>}

          <form onSubmit={handleBooking}>
            <div className="form-field">
              <label>Select Service</label>
              <div className="service-selector-grid">
                {services.map((service) => (
                  <button
                    type="button"
                    className={`service-option btn-soft ${
                      selectedService?._id === service._id ||
                      selectedService?.name === service.name
                        ? "active btn-main"
                        : ""
                    }`}
                    key={service._id || service.name}
                    onClick={() => setSelectedService(service)}
                  >
                    <strong>{service.name}</strong>
                    <span>{service.price} OMR</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-form-grid">
              <div className="form-field">
                <label>Preferred Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>

              <div className="form-field">
                <label>Preferred Time</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>

            <button className="btn-main w-100" type="submit" disabled={isLoading}>
              {isLoading ? "Saving your booking..." : "Confirm Appointment"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Booking;
