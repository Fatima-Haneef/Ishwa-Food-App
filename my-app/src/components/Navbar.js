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
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container-fluid">
        <Link className="navbar-brand fs-2 fst-italic" to="/">
          GoFood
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
          <ul className="navbar-nav me-auto mb-2">
            <li className="nav-item">
              <Link className="nav-link fs-5" to="/">
                Home
              </Link>
            </li>
            {isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link fs-5" to="/myorders">
                  My Orders
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex">
            {!isLoggedIn ? (
              <>
                <Link className="btn btn-light text-success mx-1" to="/login">
                  Login
                </Link>
                <Link className="btn btn-light text-success mx-1" to="/signup">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link className="btn btn-light text-success mx-1" to="/cart">
                  My Cart
                </Link>
                <button
                  className="btn btn-light text-danger mx-1"
                  onClick={handleLogout}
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
