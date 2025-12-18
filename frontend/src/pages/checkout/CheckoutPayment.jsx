import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./checkout.css";

export default function CheckoutPayment() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="checkout-wrapper">
        <h1>Payment Method</h1>

        <div className="checkout-box">
          <label className="radio">
            <input type="radio" name="pay" defaultChecked />
            Credit / Debit Card
          </label>

          <label className="radio">
            <input type="radio" name="pay" />
            Cash on Delivery
          </label>

          <button
            className="btn primary full"
            onClick={() => navigate("/checkout/success")}
          >
            Place Order
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
