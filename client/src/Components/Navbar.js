import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../Features/UserSlice";

const Navbar = () => {
  const user = useSelector((state) => state.users.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `nav-link${isActive ? " active" : ""}`;

  const displayName = user?.username || user?.name || "Guest";

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">
          <div className="brand-mark">💇‍♀️</div>
          <div className="brand-copy">
            Velvet Glow Salon
            <span>Elegant beauty experiences</span>
          </div>
        </NavLink>

        <div className="navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink className={linkClass} to="/">
                Home
              </NavLink>
            </li>
            {user?.role !== "admin" && (
              <li className="nav-item">
                <NavLink className={linkClass} to="/services">
                  Services
                </NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink className={linkClass} to="/reviews">
                Reviews
              </NavLink>
            </li>

            {!user && (
              <>
                <li className="nav-item">
                  <NavLink className={linkClass} to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} to="/register">
                    Register
                  </NavLink>
                </li>
              </>
            )}

            {user && (
              <>
                {user.role !== "admin" && (
                  <li className="nav-item">
                    <NavLink className={linkClass} to="/appointments">
                      My Appointments
                    </NavLink>
                  </li>
                )}
                <li className="nav-item">
                  <NavLink className={linkClass} to="/user">
                    My Profile
                  </NavLink>
                </li>
                {user.role === "admin" && (
                  <li className="nav-item">
                    <NavLink className={linkClass} to="/admin">
                      Admin
                    </NavLink>
                  </li>
                )}
                <li className="nav-item">
                  <div className="user-chip">
                    <span className="dot" />
                    Hi {displayName}
                  </div>
                </li>
                <li className="nav-item">
                  <button className="btn btn-danger ms-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
