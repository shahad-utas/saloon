import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getBookings, updateBooking } from "../Features/BookingSlice";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.users.user);
  const { bookings, isLoading } = useSelector((state) => state.bookings);

  useEffect(() => {
    if (user?.role === "admin") {
      dispatch(getBookings());
    }
  }, [dispatch, user]);

  if (!user || user.role !== "admin") {
    return (
      <div className="admin-page">
        <section className="admin-layout">
          <div className="glass-card card empty-copy">Access denied.</div>
        </section>
      </div>
    );
  }

  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce(
    (total, b) => total + Number(b.price || 0),
    0
  );
  const confirmedBookings = bookings.filter((b) => b.status === "Confirmed").length;

  const changeStatus = (id, status) => {
    dispatch(updateBooking({ id, updates: { status } }));
  };

  return (
    <div className="admin-page">
      <section className="admin-layout">
        <div className="page-header">
          <div className="page-eyebrow">Management center</div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">
            Track salon performance, monitor all bookings, and update appointment
            statuses with a clean professional overview.
          </p>
        </div>

        <div className="stats-grid">
          <div className="glass-card stat-card">
            <h5>Total Bookings</h5>
            <div className="value">{totalBookings}</div>
          </div>
          <div className="glass-card stat-card">
            <h5>Total Revenue</h5>
            <div className="value">{totalRevenue} OMR</div>
          </div>
          <div className="glass-card stat-card">
            <h5>Confirmed Visits</h5>
            <div className="value">{confirmedBookings}</div>
          </div>
        </div>

        <h3 className="mb-3">All Bookings</h3>
        {isLoading && <p className="loading-copy">Loading bookings...</p>}

        <div className="admin-booking-list">
          {bookings.map((b) => (
            <div key={b._id} className="glass-card admin-booking-card">
              <div className="appointment-top">
                <div>
                  <div className="badge-soft mb-2">Customer booking</div>
                  <h4 className="mb-1">{b.serviceName}</h4>
                  <p className="text-muted mb-0">
                    {b.username || b.email || "Unknown client"}
                  </p>
                </div>
                <div className={`status-pill ${(b.status || "pending").toLowerCase()}`}>
                  {b.status}
                </div>
              </div>

              <div className="admin-booking-grid">
                <div className="meta-box">
                  <span>Customer</span>
                  <strong>{b.username || b.email || "Unknown"}</strong>
                </div>
                <div className="meta-box">
                  <span>Date & Time</span>
                  <strong>
                    {b.date} <br /> {b.time}
                  </strong>
                </div>
                <div className="meta-box">
                  <span>Price</span>
                  <strong>{b.price} OMR</strong>
                </div>
              </div>

              <div className="appointment-actions">
                {b.status !== "Confirmed" && (
                  <button
                    className="btn btn-main"
                    onClick={() => changeStatus(b._id, "Confirmed")}
                  >
                    Confirm Booking
                  </button>
                )}
                {b.status !== "Rejected" && (
                  <button
                    className="btn btn-danger"
                    onClick={() => changeStatus(b._id, "Rejected")}
                  >
                    Reject Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
