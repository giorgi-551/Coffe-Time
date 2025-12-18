import React from "react";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "../checkout/checkout.css";

export default function TrackOrder() {
  return (
    <>
      <Navbar />

      <div className="checkout-wrapper">
        <h1>Track Your Order</h1>

        <div className="checkout-box">
          <div className="track-step done">Order Placed</div>
          <div className="track-step done">Payment Confirmed</div>
          <div className="track-step active">Preparing Order</div>
          <div className="track-step">Out for Delivery</div>
          <div className="track-step">Delivered</div>
        </div>
      </div>

      <Footer />
    </>
  );
}
