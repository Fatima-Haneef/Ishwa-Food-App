import React, { useState } from "react";

export default function FoodCard({ item }) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("half");

  const totalPrice =
    size === "full" ? item.price * 2 * quantity : item.price * quantity;

  const handleAddToCart = () => {
    const authToken = localStorage.getItem("authtoken");
    if (!authToken) {
      alert("Please login to add items to cart");
      return;
    }

    const cartItem = {
      id: item._id || Date.now(),
      name: item.name,
      image: item.image,
      description: item.description || "",
      price: item.price,
      quantity,
      size,
      totalPrice,
    };

    const existingCart = localStorage.getItem("cart");
    let cart = existingCart ? JSON.parse(existingCart) : [];

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(
      (cartItem) => cartItem.id === item._id && cartItem.size === size
    );

    if (existingItemIndex >= 0) {
      cart[existingItemIndex].quantity += quantity;
      cart[existingItemIndex].totalPrice =
        cart[existingItemIndex].size === "full"
          ? cart[existingItemIndex].price * 2 * cart[existingItemIndex].quantity
          : cart[existingItemIndex].price * cart[existingItemIndex].quantity;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${item.name} added to cart!`);
  };

  return (
    <div
      className="food-card"
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        overflow: "hidden",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          width: "100%",
          height: "180px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          backgroundColor: "#f9f9f9",
          position: "relative",
        }}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            onError={(e) => {
              console.error("Image failed to load:", item.image);
              // Try fallback image
              if (
                e.target.src !==
                window.location.origin + "/images/fish.jpg"
              ) {
                e.target.src = "/images/fish.jpg";
              }
            }}
            loading="lazy"
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#e0e0e0",
              color: "#999",
            }}
          >
            No Image
          </div>
        )}
      </div>
      <div
        style={{
          padding: "1rem",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "1.1rem",
            fontWeight: 600,
            color: "#111",
            minHeight: "2.5em",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {item.name}
        </h3>
        <p
          style={{
            margin: "0 0 0.8rem 0",
            fontSize: "0.85rem",
            color: "#666",
            lineHeight: 1.4,
            minHeight: "2.8em",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {item.description || "Delicious and popular dish"}
        </p>

        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginBottom: "1rem",
            flexWrap: "wrap",
          }}
        >
          <select
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{
              flex: "1 1 40%",
              minWidth: "80px",
              padding: "0.5rem",
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>

          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            style={{
              flex: "1 1 40%",
              minWidth: "80px",
              padding: "0.5rem",
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <option value="half">Half</option>
            <option value="full">Full</option>
          </select>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "auto",
            paddingTop: "0.8rem",
            borderTop: "1px solid #eee",
          }}
        >
          <span
            style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#28a745" }}
          >
            ₹{totalPrice}
          </span>
          <button
            onClick={handleAddToCart}
            style={{
              padding: "0.5rem 1.2rem",
              backgroundColor: "#ff9900",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#ff8800";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#ff9900";
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
