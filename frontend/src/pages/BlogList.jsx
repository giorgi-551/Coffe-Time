import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { getPosts } from "../api.js";
import { Link } from "react-router-dom";
import "./blog.css";

export default function BlogList() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    getPosts({ page, limit: 6, sort: "date", order: "desc" })
      .then(setData)
      .catch((e) => setData({ error: e.message, items: [], totalPages: 1 }));
  }, [page]);

  const items = data?.items || [];
  const hero = items[0];
  const rest = items.slice(1);

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="hero">
          <div className="h1">Our News</div>
          <div className="sub">
            Get the latest updates and deeper coffee experience from IMAJI Coffee
          </div>
        </div>

        {data?.error ? (
          <div className="errorBox">{data.error}</div>
        ) : null}

        {hero ? (
          <Link to={`/news/${hero.id}`} className="heroCard">
            <img
              className="heroImg"
              src={
                hero.imageUrl ||
                "https:URL"
              }
              alt={hero.title}
            />
            <div className="heroTitle">{hero.title}</div>
            <div className="heroMeta">
              4 Min • {new Date(hero.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
              })}
            </div>
          </Link>
        ) : null}

        <div className="hr" />

        <div className="list">
          {rest.map((p) => (
            <Link key={p.id} to={`/news/${p.id}`} className="row">
              <img
                className="thumb"
                src={
                  p.imageUrl ||
                  "https:URL"
                }
                alt={p.title}
              />
              <div className="rowText">
                <div className="rowTitle">{p.title}</div>
                <div className="rowMeta">
                  4 Min •{" "}
                  {new Date(p.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                  })}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="loadMoreWrap">
          <button
            className="loadMore"
            type="button"
            disabled={page >= (data?.totalPages || 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            Load More
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
