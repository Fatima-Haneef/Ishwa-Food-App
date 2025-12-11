import { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Carousel from "../Carousel";
import Footer from "../Footer";
import FoodCard from "../FoodCard";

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
        console.log("Fetched food data:", data.length, "items");
        setFoodItems(data || []);
        const uniqueCategories = [
          ...new Set((data || []).map((item) => item.category)),
        ].filter(Boolean);
        console.log("Categories found:", uniqueCategories);
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching food data:", err);
        setError(
          "Could not load data. Make sure the backend server is running on port 5000."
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
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading delicious food...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <Navbar />
        <div style={{ padding: "4rem", textAlign: "center" }}>
          <p style={{ color: "red", fontSize: "1.2rem" }}>{error}</p>
          <button
            className="btn btn-success mt-3"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Navbar />
      <Carousel />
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

export default Home;
