import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./auth.css";

export default function ForgotPassword() {
  return (
    <>
      <Navbar />

      <div className="auth-wrapper">
        <div className="auth-box">
          <h1>Forgot Password</h1>
          <p>Enter your email to receive a reset code</p>

          <input type="email" placeholder="Email" />

          <button className="btn primary full">Send Code</button>

          <div className="auth-footer">
            <Link to="/sign-in">Back to Sign In</Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
