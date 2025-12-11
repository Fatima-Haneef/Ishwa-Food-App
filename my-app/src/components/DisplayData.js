import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FoodCard from "./FoodCard";

// Main DisplayData Component
export default function DisplayData() {
  const [foodItems, setFoodItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/food/foodData");
        if (!res.ok) throw new Error("Failed to fetch food data");
        const data = await res.json();
        console.log("DisplayData: Fetched", data.length, "items");
        setFoodItems(data || []);
        const uniqueCategories = [
          ...new Set((data || []).map((item) => item.category)),
        ].filter(Boolean);
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("DisplayData error:", err);
        setError(
          "Unable to load data. Make sure the backend server is running on port 5000."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchFoodData();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <Navbar />
        <div style={{ padding: "4rem", textAlign: "center" }}>
          <p>Loading data...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <Navbar />
        <div style={{ padding: "4rem", textAlign: "center", color: "red" }}>
          <p>{error}</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
        {foodItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem" }}>
            <h3>No food items available</h3>
            <p className="text-muted">
              Please check if the backend server is running.
            </p>
          </div>
        ) : categories.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem" }}>
            <h3>No categories found</h3>
            <p className="text-muted">Food items: {foodItems.length}</p>
          </div>
        ) : (
          categories.map((category) => {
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
                    fontSize: "1.8rem",
                    fontWeight: 600,
                    color: "#28a745",
                  }}
                >
                  {category}
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(280px, 1fr))",
                    gap: "1.5rem",
                  }}
                >
                  {itemsInCategory.map((item, index) => (
                    <FoodCard key={item._id || `item-${index}`} item={item} />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
      <Footer />
    </div>
  );
}
