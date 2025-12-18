import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./checkout.css";

export default function CheckoutCustomer() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="checkout-wrapper">
        <h1>Customer Information</h1>

        <div className="checkout-box">
          <input placeholder="Full Name" />
          <input placeholder="Email" />
          <input placeholder="Phone Number" />

          <button
            className="btn primary full"
            onClick={() => navigate("/checkout/shipping")}
          >
            Continue to Shipping
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
