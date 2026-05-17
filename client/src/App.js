import "./App.css";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Services from "./Components/Services";
import Booking from "./Components/Booking";
import MyAppointments from "./Components/MyAppointments";
import Reviews from "./Components/Reviews";
import AdminDashboard from "./Components/AdminDashboard";
import User from "./Components/User";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/services" element={<Services />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/appointments" element={<MyAppointments />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/user" element={<User />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
