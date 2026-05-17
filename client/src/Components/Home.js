import React from "react";
import { useNavigate } from "react-router-dom";
import homeImg from "../images/home.jpg";
import { useSelector } from "react-redux";

const Home = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.users.user);
  const isLoggedIn = user && (user._id || user.email);

  const handleSignInClick = () => {
    if (user) {
      navigate("/user");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <div className="page-eyebrow">Luxury salon booking</div>
          <h1>Beauty appointments made elegant, simple, and stress free.</h1>
          <p>
            Discover a refined salon booking experience with premium beauty
            services, seamless scheduling, and personalized care created for
            modern women.
          </p>

          <div className="hero-actions">
            <button className="btn-main" onClick={handleSignInClick}>
              Explore Services
            </button>

            <button className="btn-outline" onClick={handleSignInClick}>
              {isLoggedIn ? "My Profile" : "Sign In"}
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-card">
              <h4>5+</h4>
              <span>Signature beauty services</span>
            </div>
            <div className="hero-stat-card">
              <h4>Fast</h4>
              <span>Online booking in minutes</span>
            </div>
            <div className="hero-stat-card">
              <h4>Care</h4>
              <span>Designed for comfort and style</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img src={homeImg} alt="Elegant salon interior" />
          </div>
          <div className="hero-floating-card">
            <strong>Welcome to Velvet Glow</strong>A feminine and polished salon
            space where you can book hair, makeup, and nail services with
            confidence.
          </div>
        </div>
      </section>

      <section className="home-grid">
        <div className="feature-panel">
          <div className="icon">✨</div>
          <h3>Premium Beauty Services</h3>
          <p>
            Curated salon treatments including hair styling, color, makeup, and
            nail care for every occasion.
          </p>
        </div>

        <div className="feature-panel">
          <div className="icon">📅</div>
          <h3>Effortless Booking</h3>
          <p>
            Choose your preferred service, date, and time through a clean and
            elegant booking flow.
          </p>
        </div>

        <div className="feature-panel">
          <div className="icon">💖</div>
          <h3>Client First Experience</h3>
          <p>
            Manage appointments, share reviews, and enjoy a soft luxurious theme
            crafted for a women’s salon brand.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
