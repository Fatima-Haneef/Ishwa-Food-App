import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function Signup() {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/user/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("authtoken", data.authToken);
        alert(data.message || "Account created successfully!");
        setCredentials({ name: "", email: "", password: "" });
        navigate("/"); // Redirect to home
      } else {
        alert(data.message || "Error creating account");
      }
    } catch (err) {
      console.error(err);
      alert("Server error, try again later.");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Navbar />
      <div
        className="container"
        style={{ padding: "4rem 1rem", maxWidth: "500px" }}
      >
        <div
          className="card"
          style={{
            borderRadius: "12px",
            padding: "2rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h2 className="mb-4 text-center">Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={credentials.name}
                onChange={onChange}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={credentials.email}
                onChange={onChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                value={credentials.password}
                onChange={onChange}
                required
                placeholder="Enter your password (min 5 characters)"
                minLength={5}
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 mb-3"
              style={{ padding: "0.75rem" }}
            >
              Sign Up
            </button>

            <div className="text-center">
              <span>Already have an account? </span>
              <Link to="/login" className="btn btn-outline-success btn-sm ms-2">
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
