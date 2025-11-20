// Component to display the product price
import React from "react";

function Price({ product }) {
  return <h6 className="card-text text-center">Price: {product.price}</h6>;
}

export default Price;
