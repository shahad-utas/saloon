import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Location from "./Location";
import userImg from "../images/user.png";
import { getBookings } from "../Features/BookingSlice";
import { updateProfile } from "../Features/UserSlice";

const formatDate = (dateValue) => {
  if (!dateValue) return "Not added";
  return String(dateValue).slice(0, 10);
};

const User = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.users.user);
  const { bookings } = useSelector((state) => state.bookings);
  const { isLoading } = useSelector((state) => state.users);

  const [editing, setEditing] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [profile, setProfile] = useState({
    username: "",
    phoneNumber: "",
    gender: "",
    dateOfBirth: "",
    address: "",
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    dispatch(getBookings(user._id));
    setProfile({
      username: user.username || user.name || "",
      phoneNumber: user.phoneNumber || "",
      gender: user.gender || "",
      dateOfBirth: user.dateOfBirth ? String(user.dateOfBirth).slice(0, 10) : "",
      address: user.address || "",
    });
  }, [dispatch, navigate, user]);

  if (!user) {
    return null;
  }

  const displayName = user.username || user.name || "Salon Client";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setEditing(false);
    setSuccessMsg("");
    setErrorMsg("");
    setProfile({
      username: user.username || user.name || "",
      phoneNumber: user.phoneNumber || "",
      gender: user.gender || "",
      dateOfBirth: user.dateOfBirth ? String(user.dateOfBirth).slice(0, 10) : "",
      address: user.address || "",
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!profile.username.trim()) {
      setErrorMsg("Name is required");
      return;
    }

    try {
      await dispatch(
        updateProfile({
          id: user._id,
          updates: {
            username: profile.username,
            phoneNumber: profile.phoneNumber,
            gender: profile.gender,
            dateOfBirth: profile.dateOfBirth,
            address: profile.address,
          },
        })
      ).unwrap();

      setEditing(false);
      setSuccessMsg("Profile updated successfully");
    } catch (error) {
      setErrorMsg(error?.error || "Failed to update profile");
    }
  };

  return (
    <div className="profile-page">
      <section className="profile-layout">
        <div className="page-header text-center">
          <div className="page-eyebrow">Personal account</div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle mx-auto">
            View your personal details, monitor booking activity, and update your
            profile information whenever you need.
          </p>
        </div>

        <div className="profile-grid">
          <div className="glass-card profile-card">
            <div className="profile-banner">
              <img src={userImg} alt="user" className="profile-avatar" />
              <h3 className="mb-1">{displayName}</h3>
              <p className="text-muted mb-2">{user.email}</p>
              <div className="badge-soft">{user.role}</div>
            </div>

            <div className="profile-mini-list">
              <div>
                <span>Phone</span>
                <strong>{user.phoneNumber || "Not added"}</strong>
              </div>
              <div>
                <span>Gender</span>
                <strong>{user.gender || "Not added"}</strong>
              </div>
            </div>

            <Location />
          </div>

          <div className="glass-card profile-card">
            <div className="profile-card-header">
              <div>
                <h4 className="mb-1">Account Overview</h4>
                <p className="text-muted mb-0">
                  Edit your personal salon profile details.
                </p>
              </div>

              {!editing && (
                <button className="btn btn-main" onClick={() => setEditing(true)}>
                  Edit Profile
                </button>
              )}
            </div>

            {successMsg && <p className="text-success small mb-3">{successMsg}</p>}
            {errorMsg && <p className="text-danger small mb-3">{errorMsg}</p>}

            {!editing ? (
              <>
                <div className="profile-info-list">
                  <div className="profile-info-item">
                    <span>Full Name</span>
                    <strong>{displayName}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Email Address</span>
                    <strong>{user.email}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Phone Number</span>
                    <strong>{user.phoneNumber || "Not added"}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Gender</span>
                    <strong>{user.gender || "Not added"}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Date of Birth</span>
                    <strong>{formatDate(user.dateOfBirth)}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Address</span>
                    <strong>{user.address || "Not added"}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Role</span>
                    <strong>{user.role}</strong>
                  </div>
                  <div className="profile-info-item">
                    <span>Total Appointments</span>
                    <strong>{bookings.length}</strong>
                  </div>
                </div>

                <div className="summary-box mt-4">
                  <div className="badge-soft mb-3">Beauty account notes</div>
                  <p className="text-muted mb-0">
                    Use your account to reserve services, manage schedules, and keep
                    your salon journey organized in one place.
                  </p>
                </div>
              </>
            ) : (
              <form onSubmit={handleSave} className="profile-edit-form">
                <div className="profile-form-grid">
                  <div className="form-field">
                    <label>Full Name</label>
                    <input
                      name="username"
                      value={profile.username}
                      onChange={handleChange}
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="form-field">
                    <label>Email Address</label>
                    <input value={user.email || ""} disabled />
                  </div>

                  <div className="form-field">
                    <label>Phone Number</label>
                    <input
                      name="phoneNumber"
                      value={profile.phoneNumber}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div className="form-field">
                    <label>Gender</label>
                    <select name="gender" value={profile.gender} onChange={handleChange}>
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={profile.dateOfBirth}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field">
                    <label>Address</label>
                    <input
                      name="address"
                      value={profile.address}
                      onChange={handleChange}
                      placeholder="Enter address"
                    />
                  </div>
                </div>

                <div className="profile-actions">
                  <button className="btn btn-main" type="submit" disabled={isLoading}>
                    {isLoading ? "Saving..." : "Save Changes"}
                  </button>
                  <button className="btn btn-secondary" type="button" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default User;
