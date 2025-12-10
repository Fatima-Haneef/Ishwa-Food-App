import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top bg-light">
      <div className="col-md-4 d-flex align-items-center">
        <Link to="/" className="text-decoration-none text-muted me-2">
          GoFood
        </Link>
        <span className="text-muted">© 2025 GoFood, Inc</span>
      </div>

      <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
        <li className="ms-3">
          <Link to="/privacy" className="text-muted text-decoration-none">
            Privacy
          </Link>
        </li>
        <li className="ms-3">
          <Link to="/terms" className="text-muted text-decoration-none">
            Terms
          </Link>
        </li>
      </ul>
    </footer>
  );
}
