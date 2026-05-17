import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteBooking, getBookings, updateBooking } from "../Features/BookingSlice";
import { useNavigate } from "react-router-dom";

const MyAppointments = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.users.user);
  const { bookings, isLoading, isError, errorMessage } = useSelector(
    (state) => state.bookings
  );

  const [editId, setEditId] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    dispatch(getBookings(user._id));
  }, [dispatch, navigate, user]);

  const handleSave = async (booking) => {
    if (!newDate || !newTime) {
      alert("Please select date and time");
      return;
    }

    await dispatch(
      updateBooking({
        id: booking._id,
        updates: { date: newDate, time: newTime },
      })
    );

    setEditId(null);
    setNewDate("");
    setNewTime("");
  };

  if (!user) return null;

  return (
    <div className="appointments-page">
      <section className="appointments-layout">
        <div className="page-header">
          <div className="page-eyebrow">Appointment manager</div>
          <h1 className="page-title">My Appointments</h1>
          <p className="page-subtitle">
            Review your upcoming salon visits, reschedule them, or remove a
            booking when needed.
          </p>
        </div>

        {isLoading && <p className="loading-copy">Loading appointments...</p>}
        {isError && <p className="text-danger small mb-3">{errorMessage}</p>}

        {!isLoading && bookings.length === 0 ? (
          <div className="glass-card card empty-copy">
            No bookings yet. Start by choosing a service you love.
          </div>
        ) : (
          <div className="appointments-grid">
            {bookings.map((b) => {
              const status = (b.status || "Pending").toLowerCase();
              const canDelete = status === "pending" || status === "rejected";
              const canEdit = status === "pending";

              return (
              <div key={b._id} className="glass-card appointment-card">
                <div className="appointment-top">
                  <div>
                    <div className="badge-soft mb-2">Reserved service</div>
                    <h4 className="mb-1">{b.serviceName}</h4>
                    <p className="text-muted mb-0">A tailored beauty session just for you.</p>
                  </div>
                  <div className={`status-pill ${(b.status || "pending").toLowerCase()}`}>
                    {b.status}
                  </div>
                </div>

                <div className="appointment-meta">
                  <div className="meta-box">
                    <span>Price</span>
                    <strong>{b.price} OMR</strong>
                  </div>
                  <div className="meta-box">
                    <span>Date</span>
                    <strong>{b.date}</strong>
                  </div>
                  <div className="meta-box">
                    <span>Time</span>
                    <strong>{b.time}</strong>
                  </div>
                  <div className="meta-box">
                    <span>Booking ID</span>
                    <strong>{String(b._id).slice(-6)}</strong>
                  </div>
                </div>

                <div className="appointment-actions">
                  {canEdit && (
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => {
                        setEditId(b._id);
                        setNewDate(b.date || "");
                        setNewTime(b.time || "");
                      }}
                    >
                      Edit Booking
                    </button>
                  )}

                  {canDelete ? (
                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        if (window.confirm("Delete this booking?")) {
                          dispatch(deleteBooking(b._id));
                        }
                      }}
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="badge-soft">Cannot delete confirmed booking</span>
                  )}
                </div>

                {canEdit && editId === b._id && (
                  <div className="edit-inline-card">
                    <div className="booking-form-grid">
                      <div className="form-field mb-0">
                        <label>New Date</label>
                        <input
                          type="date"
                          value={newDate}
                          onChange={(e) => setNewDate(e.target.value)}
                        />
                      </div>
                      <div className="form-field mb-0">
                        <label>New Time</label>
                        <input
                          type="time"
                          value={newTime}
                          onChange={(e) => setNewTime(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="appointment-actions mt-3">
                      <button className="btn btn-main" onClick={() => handleSave(b)}>
                        Save Changes
                      </button>
                      <button className="btn btn-secondary" onClick={() => setEditId(null)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default MyAppointments;
