import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./product.css";

export default function ProductDetail() {
  const [qty, setQty] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="container product-wrapper">
        {/* LEFT IMAGE */}
        <div className="product-image">
          {/* PRODUCT IMAGE URL HERE */}
          <img
            src=""
            alt="Coffee Product"
          />
        </div>

        {/* RIGHT INFO */}
        <div className="product-info">
          <h1>Arabica Coffee Beans</h1>
          <div className="product-price">$12.50</div>

          <p className="product-desc">
            Premium Arabica coffee beans with smooth flavor and rich aroma.
          </p>

          {expanded && (
            <p className="product-desc more">
              Our Arabica beans are carefully sourced from selected farms and
              roasted to perfection. Ideal for espresso, filter, or manual brew.
              Enjoy a balanced acidity and long-lasting aftertaste.
            </p>
          )}

          <button
            className="read-more"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show Less" : "Read More"}
          </button>

          {/* QUANTITY */}
          <div className="qty-control">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          {/* ACTION */}
          import { useNavigate } from "react-router-dom";

        </div>
      </div>

      <Footer />
    </>
  );
}
