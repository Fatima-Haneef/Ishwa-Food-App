import React, { useState } from "react";

function Card({ item }) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("half");

  const calculatePrice = () => {
    let basePrice = item.price;
    if (size === "full") basePrice *= 2;
    return basePrice * quantity;
  };

  const handleAddToCart = () => {
    console.log("Added to cart:", {
      ...item,
      quantity,
      size,
      totalPrice: calculatePrice(),
    });
    alert(`${item.name} added! Total: ₹${calculatePrice()}`);
  };

  return (
    <div
      className="card mt-3"
      style={{
        width: "18rem",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
      }}
    >
      <img
        src={item.imgSrc || "/fish.jpg"}
        className="card-img-top"
        alt={item.name}
        style={{ height: "120px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <p className="card-text">{item.description || "Delicious and popular dish."}</p>

        <div className="d-flex align-items-center mb-2">
          <select
            className="form-select me-2"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <select
            className="form-select me-2"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="half">Half</option>
            <option value="full">Full</option>
          </select>

          <span className="fw-bold">₹{calculatePrice()}</span>
        </div>

        <button
          className="btn btn-warning w-100"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Card;
