import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const authToken = localStorage.getItem("authtoken");
    if (!authToken) {
      navigate("/login");
      return;
    }

    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, [navigate]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeFromCart = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => {
      const itemTotal =
        item.size === "full"
          ? item.price * 2 * item.quantity
          : item.price * item.quantity;
      return sum + itemTotal;
    }, 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Save order to localStorage (in a real app, this would be sent to backend)
    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: cartItems,
      total: calculateTotal(),
      status: "Processing",
    };

    const existingOrders = localStorage.getItem("orders");
    const orders = existingOrders ? JSON.parse(existingOrders) : [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    alert(`Order placed! Total: ₹${calculateTotal()}`);
    localStorage.removeItem("cart");
    setCartItems([]);
    navigate("/myorders");
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <Navbar />
        <div
          className="container"
          style={{ padding: "4rem 1rem", textAlign: "center" }}
        >
          <h2 className="mb-4">Your Cart is Empty</h2>
          <p className="text-muted mb-4">
            Add some delicious items to your cart!
          </p>
          <Link to="/" className="btn btn-success btn-lg">
            Continue Shopping
          </Link>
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
        <h2 className="mb-4">Shopping Cart</h2>
        <div className="row">
          <div className="col-lg-8">
            {cartItems.map((item) => {
              const itemTotal =
                item.size === "full"
                  ? item.price * 2 * item.quantity
                  : item.price * item.quantity;
              return (
                <div
                  key={item.id}
                  className="card mb-3"
                  style={{
                    borderRadius: "12px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <div className="card-body">
                    <div className="row align-items-center">
                      <div className="col-md-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: "100%",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                      </div>
                      <div className="col-md-4">
                        <h5 className="mb-1">{item.name}</h5>
                        <p className="text-muted mb-0 small">
                          {item.description}
                        </p>
                        <span className="badge bg-secondary mt-2">
                          {item.size === "full" ? "Full" : "Half"}
                        </span>
                      </div>
                      <div className="col-md-3">
                        <div className="d-flex align-items-center">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                          >
                            -
                          </button>
                          <span className="mx-3">{item.quantity}</span>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="col-md-2 text-center">
                        <strong className="text-success">₹{itemTotal}</strong>
                      </div>
                      <div className="col-md-1 text-end">
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => removeFromCart(item.id)}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="col-lg-4">
            <div
              className="card"
              style={{
                position: "sticky",
                top: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <div className="card-body">
                <h5 className="card-title mb-4">Order Summary</h5>
                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal:</span>
                  <strong>₹{calculateTotal()}</strong>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Delivery:</span>
                  <strong className="text-success">FREE</strong>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <h5>Total:</h5>
                  <h5 className="text-success">₹{calculateTotal()}</h5>
                </div>
                <button
                  className="btn btn-success w-100 btn-lg"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
