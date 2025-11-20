// Component for the product description
import React from "react";

function Description({ product }) {
  return (
    <p className="card-text text-muted text-center">{product.description}</p>
  );
}

export default Description;
