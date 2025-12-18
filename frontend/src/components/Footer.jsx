import React from "react";
import "../styles/global.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h2>Our Location</h2>
        <div className="meta">
          Jl. Bangkringan No 19, RT.11/RW.2, Kota Surabaya, 60124 <br />
          Customer Service +6282-2876-6862 <br />
          We Are Open from Sun - Mon 10 AM - 22 PM
        </div>

        <div className="bottom">
          <div>© 2023 IMAJI COFFEE, All rights reserved</div>
          <div style={{ display: "flex", gap: 14 }}>
            <a href="#">Terms and Conditions</a>
            <span>|</span>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
