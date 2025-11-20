// Component to show the product name
import React from "react";

function Name({ product }) {
  return <h4 className="card-title text-center fs-3">{product.name}</h4>;
}

export default Name;
