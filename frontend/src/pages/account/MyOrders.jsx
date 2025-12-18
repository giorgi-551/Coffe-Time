import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./account.css";

export default function MyOrders() {
  const orders = [
    {
      id: "ORD-10231",
      date: "Aug 20, 2023",
      total: "$25.00",
      status: "Waiting for Payment"
    },
    {
      id: "ORD-10218",
      date: "Aug 12, 2023",
      total: "$18.50",
      status: "Completed"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="account-wrapper">
        <h1>My Orders</h1>

        <div className="orders-list">
          {orders.map((o) => (
            <Link key={o.id} to={`/account/orders/${o.id}`} className="order-card">
              <div>
                <strong>{o.id}</strong>
                <div className="order-date">{o.date}</div>
              </div>

              <div className="order-info">
                <div>{o.total}</div>
                <span className={`status ${o.status.replaceAll(" ", "-").toLowerCase()}`}>
                  {o.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
