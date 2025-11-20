// Component to show the product image with hover effect
import React, { useState } from "react";

function Image({ product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <img
      src={product.imageUrl}
      alt={product.name}
      className="card-img-top"
      style={{
        transition: "transform 0.3s ease",
        transform: isHovered ? "scale(1.05)" : "scale(1)",
        cursor: "pointer",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    />
  );
}

export default Image;
