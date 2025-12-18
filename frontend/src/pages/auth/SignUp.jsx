import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import { saveAuth } from "../../auth.js";
import "./auth.css";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit() {
    setError("");
    const res = await fetch("http://localhost:4000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
      return;
    }

    saveAuth(data.token, data.role);
    navigate("/");
  }

  return (
    <>
      <Navbar />

      <div className="auth-wrapper">
        <div className="auth-box">
          <h1>Create Account</h1>
          {error && <p className="error">{error}</p>}

          <input placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
          <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn primary full" onClick={submit}>
            Sign Up
          </button>

          <div className="auth-footer">
            Already have an account? <Link to="/sign-in">Sign In</Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
