import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("authtoken");

  const handleLogout = () => {
    localStorage.removeItem("authtoken");
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-success"
      style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
    >
      <div className="container-fluid">
        <Link
          className="navbar-brand fs-2 fst-italic fw-bold"
          to="/"
          style={{ letterSpacing: "1px" }}
        >
          🍔 GoFood
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className="nav-link fs-5"
                to="/"
                style={{ fontWeight: 500 }}
              >
                Home
              </Link>
            </li>
            {isLoggedIn && (
              <li className="nav-item">
                <Link
                  className="nav-link fs-5"
                  to="/myorders"
                  style={{ fontWeight: 500 }}
                >
                  My Orders
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex flex-wrap gap-2">
            {!isLoggedIn ? (
              <>
                <Link
                  className="btn btn-light text-success mx-1"
                  to="/login"
                  style={{ borderRadius: "20px", fontWeight: 500 }}
                >
                  Login
                </Link>
                <Link
                  className="btn btn-light text-success mx-1"
                  to="/signup"
                  style={{ borderRadius: "20px", fontWeight: 500 }}
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  className="btn btn-light text-success mx-1"
                  to="/cart"
                  style={{ borderRadius: "20px", fontWeight: 500 }}
                >
                  🛒 My Cart
                </Link>
                <button
                  className="btn btn-light text-danger mx-1"
                  onClick={handleLogout}
                  style={{ borderRadius: "20px", fontWeight: 500 }}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
