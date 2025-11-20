import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Importing the product components
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import products from "./Product";

// No name provided, so it will show "Hello, there!"
const firstName = "";

function App() {
  // Different styles for each card to make them look varied
  const cardClasses = [
    "bg-light border-primary",
    "bg-white border-success",
    "bg-light border-info",
  ];

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Featured Products</h1>
      <div className="row">
        {/* Loop through products and create a card for each */}
        {products.map((product, index) => (
          <div key={index} className="col-lg-4 col-md-6 col-sm-12 mb-4">
            <div
              className={`card shadow-lg h-100 ${
                cardClasses[index % cardClasses.length]
              }`}
            >
              <Image product={product} />
              <div className="card-body d-flex flex-column">
                <Name product={product} />
                <Price product={product} />
                <Description product={product} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Greeting section at the bottom */}
      <div className="text-center mt-4 p-3 bg-light text-dark rounded shadow-sm">
        <h3 className="mb-2">Hello, {firstName ? firstName : "there!"}</h3>
        <span style={{ fontSize: "2rem" }}>👋</span>
      </div>
    </div>
  );
}

export default App;
