import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import { saveAuth } from "../../auth.js";
import "./auth.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e?.preventDefault();
    setError("");
    
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      let data;
      try {
        data = await res.json();
      } catch {
        setError("Invalid response from server");
        return;
      }

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      if (!data.token || !data.role) {
        setError("Invalid response from server");
        return;
      }

      saveAuth(data.token, data.role);

      // redirect by role
      navigate(data.role === "ADMIN" ? "/admin" : "/");
    } catch (err) {
      setError("Network error. Please try again.");
      console.error("Login error:", err);
    }
  }

  return (
    <>
      <Navbar />

      <div className="auth-wrapper">
        <div className="auth-box">
          <h1>Welcome Back</h1>
          {error && <p className="error">{error}</p>}

          <form onSubmit={submit}>
            <input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="btn primary full">
              Sign In
            </button>
          </form>

          <Link to="/forgot-password" className="auth-link">
            Forgot Password?
          </Link>

          <div className="auth-footer">
            Don’t have an account? <Link to="/sign-up">Sign Up</Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
