import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="home-hero">
        <div className="container">
          <h1 className="home-title">
            Our Coffee <br /> Your Moment
          </h1>
          <p className="home-subtitle">
            Discover the best coffee experience with Imaji Coffee.
            Carefully sourced, beautifully brewed.
          </p>

          <div className="home-actions">
            <button
              className="btn primary"
              onClick={() => navigate("/product/1")}
            >
              Order Now
            </button>

            <button
              className="btn"
              onClick={() => navigate("/news")}
            >
              Explore Menu
            </button>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="home-section">
        <div className="container home-grid">
          <div>
            <h2>Our Story</h2>
            <p>
              Imaji Coffee was born from passion and dedication to
              deliver authentic coffee experiences. We collaborate
              with local farmers and bring the finest beans to your cup.
            </p>
          </div>

          <div className="home-image-placeholder">
            {/* REPLACE WITH IMAGE LATER */}
            STORY IMAGE
          </div>
        </div>
      </section>

      {/* FEATURE */}
      <section className="home-section alt">
        <div className="container home-grid reverse">
          <div>
            <h2>Fresh & Premium Beans</h2>
            <p>
              Our beans are carefully selected and roasted to ensure
              premium quality and unforgettable taste.
            </p>
          </div>

          <div className="home-image-placeholder">
            PRODUCT IMAGE
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="container">
          <h2>Ready for a Coffee Break?</h2>
          <p>Order your favorite coffee now and enjoy the moment.</p>

          <button
            className="btn primary"
            onClick={() => navigate("/checkout")}
          >
            Order Coffee
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}
