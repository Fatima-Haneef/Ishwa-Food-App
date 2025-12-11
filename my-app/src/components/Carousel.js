import React from "react";

export default function Carousel() {
  const images = [
    { src: "/images/cake.jpg", alt: "Cake" },
    { src: "/images/burger.jpg", alt: "Burger" },
    { src: "/images/mutton.jpg", alt: "Mutton" },
  ];

  return (
    <div
      id="carouselExampleFade"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
    >
      {/* Search Bar Overlay */}
      <div
        className="carousel-caption d-flex justify-content-center"
        style={{ zIndex: 10, bottom: "30%" }}
      >
        <form className="d-flex" style={{ width: "90%", maxWidth: "600px" }}>
          <input
            type="search"
            className="form-control me-2"
            placeholder="Search for food..."
            aria-label="Search"
            style={{ borderRadius: "25px", padding: "0.75rem 1.5rem" }}
          />
          <button
            type="submit"
            className="btn btn-success text-white"
            style={{ borderRadius: "25px", padding: "0.75rem 2rem" }}
          >
            Search
          </button>
        </form>
      </div>

      <div className="carousel-inner">
        {images.map((img, index) => (
          <div
            key={index}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <img
              src={img.src}
              className="d-block w-100"
              alt={img.alt}
              style={{
                filter: "brightness(50%)",
                objectFit: "cover",
                height: "400px",
                minHeight: "300px",
              }}
              onError={(e) => {
                e.target.src = "/images/burger.jpg";
              }}
            />
          </div>
        ))}
      </div>

      {/* Carousel Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleFade"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleFade"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
