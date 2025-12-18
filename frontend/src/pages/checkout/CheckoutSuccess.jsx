import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./checkout.css";

export default function CheckoutSuccess() {
  return (
    <>
      <Navbar />

      <div className="checkout-wrapper">
        <div className="success-box">
          <h1>Order Successful 🎉</h1>
          <p>Your coffee is on the way. Thank you for ordering from Imaji Coffee.</p>

          <Link to="/" className="btn primary">
            Back to Home
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}
