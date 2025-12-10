import { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Carousel from "../Carousel";
import Footer from "../Footer";

// Reusable Food Card Component
function FoodCard({ item }) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("half");

  const totalPrice = size === "full" ? item.price * 2 * quantity : item.price * quantity;

  const handleAddToCart = () => {
    console.log("Added to cart:", { ...item, quantity, size, totalPrice });
    alert(`${item.name} added! Total: ₹${totalPrice}`);
  };

  return (
    <div
      className="food-card"
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        overflow: "hidden",
        transition: "0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          width: "100%",
          height: "140px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          backgroundColor: "#f9f9f9",
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div style={{ padding: "0.8rem", flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <h3
          style={{
            margin: "0 0 0.4rem 0",
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#111",
            height: "2.2em",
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
            margin: "0 0 0.6rem 0",
            fontSize: "0.75rem",
            color: "#666",
            lineHeight: 1.3,
            height: "2.6em",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {item.description}
        </p>

        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.8rem" }}>
          <select
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{
              flex: 1,
              padding: "0.35rem",
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "3px",
              fontWeight: 600,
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
              flex: 1,
              padding: "0.35rem",
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "3px",
              fontWeight: 600,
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
            paddingTop: "0.6rem",
            borderTop: "1px solid #eee",
          }}
        >
          <span style={{ fontWeight: "bold", fontSize: "0.95rem", color: "#b12704" }}>
            ₹{totalPrice}
          </span>
          <button
            onClick={handleAddToCart}
            style={{
              padding: "0.4rem 0.9rem",
              backgroundColor: "#ff9900",
              border: "none",
              borderRadius: "4px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Main Home Component
function Home() {
  const [foodItems, setFoodItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/food/foodData");
        if (!response.ok) throw new Error("Failed to fetch food data");
        const data = await response.json();
        setFoodItems(data || []);
        setCategories([...new Set((data || []).map((item) => item.category))]);
      } catch (err) {
        console.error(err);
        setError("Could not load data");
      } finally {
        setLoading(false);
      }
    };

    fetchFoodData();
  }, []);

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;
  if (error) return <p style={{ padding: "2rem", color: "red" }}>{error}</p>;

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Navbar />
      <Carousel />
      <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
        {categories.map((category) => {
          const itemsInCategory = foodItems.filter(
            (item) => item.category?.toLowerCase() === category.toLowerCase()
          );
          if (!itemsInCategory.length) return null;

          return (
            <div key={category} style={{ marginBottom: "3rem" }}>
              <h2
                style={{
                  marginBottom: "1.5rem",
                  textTransform: "capitalize",
                  fontSize: "1.4rem",
                  fontWeight: 500,
                }}
              >
                {category}
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "1.2rem",
                }}
              >
                {itemsInCategory.map((item) => (
                  <FoodCard key={item._id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default Home;
