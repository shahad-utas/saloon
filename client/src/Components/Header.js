import React from "react";
import { Navbar, Nav, NavItem } from "reactstrap";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Navbar
      expand="md"
      style={{
        background: "linear-gradient(to right, #ff9a9e, #fad0c4)",
        padding: "15px",
      }}
    >
      <h4 className="text-white fw-bold">💇‍♀️ Salon Booking</h4>

      <Nav className="ms-auto">
        <NavItem className="mx-2">
          <Link to="/" className="text-white text-decoration-none">
            Home
          </Link>
        </NavItem>

        <NavItem className="mx-2">
          <Link to="/services" className="text-white text-decoration-none">
            Services
          </Link>
        </NavItem>

        <NavItem className="mx-2">
          <Link to="/appointments" className="text-white text-decoration-none">
            My Appointments
          </Link>
        </NavItem>

        <NavItem className="mx-2">
          <Link to="/reviews" className="text-white text-decoration-none">
            Reviews
          </Link>
        </NavItem>

        <NavItem className="mx-2">
          <Link to="/admin" className="text-white text-decoration-none">
            Admin
          </Link>
        </NavItem>
      </Nav>
    </Navbar>
  );
};

export default Header;