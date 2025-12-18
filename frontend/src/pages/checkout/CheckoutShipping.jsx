import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./checkout.css";

export default function CheckoutShipping() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="checkout-wrapper">
        <h1>Shipping Address</h1>

        <div className="checkout-box">
          <input placeholder="Street Address" />
          <input placeholder="City" />
          <input placeholder="Postal Code" />
          <input placeholder="Country" />

          <button
            className="btn primary full"
            onClick={() => navigate("/checkout/payment")}
          >
            Continue to Payment
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
