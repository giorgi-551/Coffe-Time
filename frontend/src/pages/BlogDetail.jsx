import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { getPost, getPosts } from "../api.js";
import { Link, useParams } from "react-router-dom";
import "./detail.css";

export default function BlogDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [other, setOther] = useState([]);

  useEffect(() => {
    getPost(id).then(setPost).catch(() => setPost({ error: "Not found" }));
    getPosts({ page: 1, limit: 6, sort: "date", order: "desc" })
      .then((d) => setOther(d.items.filter((x) => x.id !== id).slice(0, 2)))
      .catch(() => setOther([]));
  }, [id]);

  if (!post) return null;
  if (post.error) {
    return (
      <>
        <Navbar />
        <div className="container" style={{ padding: "40px 0" }}>
          {post.error}
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="detailHero">
          <h1 className="detailTitle">{post.title}</h1>
          <div className="detailDate">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            })}
          </div>

          <img
            className="detailImg"
            src={
              post.imageUrl ||
              "https:URL"
            }
            alt={post.title}
          />

          <div className="detailBody">
            {String(post.content)
              .split("\n")
              .filter(Boolean)
              .map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
          </div>
        </div>

        <div className="otherWrap">
          <div className="otherTitle">Other News</div>
          <div className="otherHr" />

          <div className="otherGrid">
            {other.map((p) => (
              <Link className="otherCard" key={p.id} to={`/news/${p.id}`}>
                <img
                  className="otherImg"
                  src={
                    p.imageUrl ||
                    "https:URL"
                  }
                  alt={p.title}
                />
                <div className="otherCardTitle">{p.title}</div>
                <div className="otherMeta">
                  4 Min •{" "}
                  {new Date(p.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                  })}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
