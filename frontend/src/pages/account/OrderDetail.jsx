import React from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./account.css";

export default function OrderDetail() {
  const { id } = useParams();

  return (
    <>
      <Navbar />

      <div className="account-wrapper">
        <h1>Order Details</h1>

        <div className="order-detail-box">
          <div className="detail-row">
            <span>Order ID</span>
            <strong>{id}</strong>
          </div>

          <div className="detail-row">
            <span>Status</span>
            <span className="status waiting">Waiting for Payment</span>
          </div>

          <div className="detail-row">
            <span>Total</span>
            <strong>$25.00</strong>
          </div>

          <div className="detail-row">
            <span>Payment</span>
            <strong>Bank Transfer</strong>
          </div>

          <Link to="/track-order" className="btn primary full">
            Track Order
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}
