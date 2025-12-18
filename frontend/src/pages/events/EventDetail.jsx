import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Navbar.jsx";
import "./events.css";

export default function EventDetail() {
  const { id } = useParams();

  return (
    <>
      <Navbar />

      <div className="container event-detail">
        <h1>Event #{id}</h1>

        <img
          src="https:URL"
          alt="Event"
        />

        <div className="event-content">
          <p>
            Join us for an exclusive Imaji Coffee event where coffee lovers
            gather to learn, share, and enjoy premium coffee experiences.
          </p>

          <ul>
            <li><strong>Date:</strong> September 12, 2023</li>
            <li><strong>Location:</strong> Imaji Coffee Space</li>
            <li><strong>Capacity:</strong> 30 Participants</li>
          </ul>

          <button className="btn primary">
            Register Event
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
