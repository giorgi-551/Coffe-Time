import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./events.css";

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Coffee Brewing Workshop",
      date: "September 12, 2023",
      location: "Imaji Coffee Space",
      image: "https:URL"
    },
    {
      id: 2,
      title: "Latte Art Competition",
      date: "October 2, 2023",
      location: "Surabaya",
      image: "https:URL"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="container events-wrapper">
        <h1 className="events-title">Our Events</h1>
        <p className="events-subtitle">
          Join our coffee events and expand your coffee experience
        </p>

        <div className="events-grid">
          {events.map((e) => (
            <Link to={`/events/${e.id}`} key={e.id} className="event-card">
              <img src={e.image} alt={e.title} />
              <div className="event-info">
                <h3>{e.title}</h3>
                <span>{e.date}</span>
                <p>{e.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
