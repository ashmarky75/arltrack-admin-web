import React, { useState, useEffect } from "react";
import "../styles/sBody.css";
import slides from "../js/sCarousel";

const SBody = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="body-container">

      <div className="carousel">
        <img src={slides[current].image} alt="carousel" />
      </div>

      <div className="carousel-text">
        <p>{slides[current].text}</p>
      </div>

    </div>
  );
};

export default SBody;
