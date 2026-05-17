import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.users);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const user = await dispatch(login({ email, password })).unwrap();
      if (user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/services");
      }
    } catch (error) {
      setErrorMsg(error?.error || "Wrong email or password");
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-layout">
        <div className="auth-side">
          <div>
            <div className="page-eyebrow" style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}>
              Welcome back
            </div>
            <h2>Step into your beauty schedule with ease.</h2>
            <p>
              Log in to manage your salon appointments, explore services, and
              enjoy a refined women’s salon experience.
            </p>
            <div className="auth-badges mt-4">
              <span>Elegant booking flow</span>
              <span>Personal dashboard</span>
              <span>Fast reservations</span>
            </div>
          </div>

          <div>
            <h6 className="mb-3">Why clients love it</h6>
            <ul className="mb-0">
              <li>Easy access to services and appointments</li>
              <li>Beautiful modern design made for a feminine brand</li>
              <li>Quick booking updates from one account</li>
            </ul>
          </div>
        </div>

        <div className="glass-card auth-form-card">
          <h3>Login</h3>
          <p>Enter your details to access your salon account.</p>
          {errorMsg && <p className="text-danger small mb-3">{errorMsg}</p>}

          <form onSubmit={handleLogin}>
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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn btn-main w-100" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Sign In"}
            </button>

            <p className="mt-4 mb-0 text-center">
              Do not have an account?{" "}
              <span className="auth-link" onClick={() => navigate("/register")}>
                Create one now
              </span>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Login;
