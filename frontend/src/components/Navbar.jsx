import React from "react";
import { Link } from "react-router-dom";
import "../styles/global.css";
import { isLoggedIn, logout, getRole } from "../auth.js";


export default function Navbar() {
  return (
    <div className="container">
      <div className="nav">
        {/* LOGO → HOME */}
        <Link to="/" className="brand">
          IMAJI <span>Coffee.</span>
        </Link>

        {/* NAV LINKS */}
        <div className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/news">News</Link>
          <Link to="/events">Events</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/community">Community</Link>
          <Link to="/account/orders">My Orders</Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="navright">
          {isLoggedIn() ? (
            <>
              {getRole() === "ADMIN" && (
                <Link to="/admin" className="btn">Admin</Link>
              )}
              <button className="btn" onClick={() => { logout(); window.location.href = "/"; }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/product/1" className="btn primary">
                Order
              </Link>
              <Link to="/sign-in" className="btn">
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
