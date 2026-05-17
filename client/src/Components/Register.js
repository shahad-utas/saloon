import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.users);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [address, setAddress] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      await dispatch(
        registerUser({
          username,
          email,
          password,
          role: "user",
          phoneNumber,
          gender,
          dateOfBirth,
          address,
        })
      ).unwrap();
      navigate("/login");
    } catch (error) {
      setErrorMsg(error?.error || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-layout auth-layout-wide">
        <div className="auth-side">
          <div>
            <div
              className="page-eyebrow"
              style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}
            >
              Join Velvet Glow
            </div>
            <h2>Create your account and start booking your beauty moments.</h2>
            <p>
              Register once to save appointments, check your booking history,
              and enjoy a polished online salon experience.
            </p>
            <div className="auth-badges mt-4">
              <span>Exclusive salon access</span>
              <span>Faster future bookings</span>
              <span>Personal profile</span>
            </div>
          </div>

          <div>
            <h6 className="mb-3">Account benefits</h6>
            <ul className="mb-0">
              <li>Save your personal salon profile</li>
              <li>Edit your information from My Profile</li>
              <li>Book and manage appointments in one place</li>
            </ul>
          </div>
        </div>

        <div className="glass-card auth-form-card">
          <h3>Create Account</h3>
          <p>Fill in your details to create your salon profile.</p>
          {errorMsg && <p className="text-danger small mb-3">{errorMsg}</p>}

          <form onSubmit={handleRegister}>
            <div className="register-form-grid">
              <div className="form-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label>Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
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
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label>Address</label>
              <input
                type="text"
                placeholder="Enter your address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <button className="btn btn-main w-100" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Register"}
            </button>

            <p className="mt-4 mb-0 text-center">
              Already have an account?{" "}
              <span className="auth-link" onClick={() => navigate("/login")}>
                Sign in
              </span>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Register;
