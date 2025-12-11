import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const authToken = localStorage.getItem("authtoken");
    if (!authToken) {
      navigate("/login");
      return;
    }

    // Load orders from localStorage (in a real app, this would come from an API)
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, [navigate]);

  if (orders.length === 0) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <Navbar />
        <div
          className="container"
          style={{ padding: "4rem 1rem", textAlign: "center" }}
        >
          <h2 className="mb-4">My Orders</h2>
          <p className="text-muted mb-4">You haven't placed any orders yet.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Navbar />
      <div
        className="container"
        style={{ padding: "2rem 1rem", maxWidth: "1200px" }}
      >
        <h2 className="mb-4">My Orders</h2>
        {orders.map((order, index) => (
          <div
            key={index}
            className="card mb-3"
            style={{
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 className="mb-1">Order #{order.id || index + 1}</h5>
                  <p className="text-muted mb-0 small">
                    {order.date || new Date().toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`badge ${
                    order.status === "Delivered" ? "bg-success" : "bg-warning"
                  }`}
                >
                  {order.status || "Processing"}
                </span>
              </div>
              <div className="row">
                {order.items?.map((item, itemIndex) => (
                  <div key={itemIndex} className="col-md-6 mb-2">
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          marginRight: "10px",
                        }}
                      />
                      <div>
                        <strong>{item.name}</strong>
                        <br />
                        <small className="text-muted">
                          {item.quantity}x{" "}
                          {item.size === "full" ? "Full" : "Half"}
                        </small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Total Amount:</span>
                <strong className="text-success">₹{order.total || 0}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
