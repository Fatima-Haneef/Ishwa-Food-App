import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="d-flex flex-wrap justify-content-between align-items-center py-4 mt-5 border-top bg-light"
      style={{ marginTop: "auto" }}
    >
      <div className="col-md-4 d-flex align-items-center px-3">
        <Link to="/" className="text-decoration-none text-success me-2 fw-bold">
          🍔 GoFood
        </Link>
        <span className="text-muted">© 2025 GoFood, Inc</span>
      </div>

      <ul className="nav col-md-4 justify-content-end list-unstyled d-flex px-3">
        <li className="ms-3">
          <Link
            to="/privacy"
            className="text-muted text-decoration-none"
            style={{ transition: "color 0.3s" }}
            onMouseEnter={(e) => (e.target.style.color = "#28a745")}
            onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
          >
            Privacy
          </Link>
        </li>
        <li className="ms-3">
          <Link
            to="/terms"
            className="text-muted text-decoration-none"
            style={{ transition: "color 0.3s" }}
            onMouseEnter={(e) => (e.target.style.color = "#28a745")}
            onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
          >
            Terms
          </Link>
        </li>
      </ul>
    </footer>
  );
}
