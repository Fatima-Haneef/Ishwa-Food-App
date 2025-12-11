import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function Terms() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Navbar />
      <div
        className="container"
        style={{ padding: "3rem 1rem", maxWidth: "900px" }}
      >
        <h1 className="mb-4">Terms of Service</h1>
        <div className="card" style={{ borderRadius: "12px", padding: "2rem" }}>
          <h3 className="mb-3">Acceptance of Terms</h3>
          <p className="mb-4">
            By accessing and using GoFood, you accept and agree to be bound by
            the terms and provision of this agreement.
          </p>

          <h3 className="mb-3">Use License</h3>
          <p className="mb-4">
            Permission is granted to temporarily use GoFood for personal,
            non-commercial transitory viewing only. This is the grant of a
            license, not a transfer of title.
          </p>

          <h3 className="mb-3">User Account</h3>
          <p className="mb-4">
            You are responsible for maintaining the confidentiality of your
            account and password. You agree to accept responsibility for all
            activities that occur under your account.
          </p>

          <h3 className="mb-3">Ordering and Payment</h3>
          <p className="mb-4">
            All orders are subject to availability. Prices are subject to change
            without notice. We reserve the right to refuse or cancel any order.
          </p>

          <h3 className="mb-3">Contact Us</h3>
          <p>
            If you have any questions about these Terms of Service, please
            contact us at
            <a href="mailto:support@gofood.com"> support@gofood.com</a>.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
