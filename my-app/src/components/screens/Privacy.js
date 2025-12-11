import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function Privacy() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Navbar />
      <div
        className="container"
        style={{ padding: "3rem 1rem", maxWidth: "900px" }}
      >
        <h1 className="mb-4">Privacy Policy</h1>
        <div className="card" style={{ borderRadius: "12px", padding: "2rem" }}>
          <h3 className="mb-3">Information We Collect</h3>
          <p className="mb-4">
            We collect information that you provide directly to us, including
            your name, email address, and location when you create an account or
            place an order.
          </p>

          <h3 className="mb-3">How We Use Your Information</h3>
          <p className="mb-4">
            We use the information we collect to process your orders,
            communicate with you, and improve our services.
          </p>

          <h3 className="mb-3">Data Security</h3>
          <p className="mb-4">
            We implement appropriate security measures to protect your personal
            information. However, no method of transmission over the Internet is
            100% secure.
          </p>

          <h3 className="mb-3">Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at
            <a href="mailto:privacy@gofood.com"> privacy@gofood.com</a>.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
