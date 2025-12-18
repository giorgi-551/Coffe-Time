import React, { useEffect, useMemo, useState } from "react";
import { createPost, deletePost, getPosts, updatePost } from "../api.js";
import "./admin.css";

function Snackbar({ msg, kind, onClose }) {
  if (!msg) return null;
  return (
    <div className={`snack ${kind}`}>
      <div>{msg}</div>
      <button onClick={onClose} type="button">✕</button>
    </div>
  );
}

function Confirm({ open, title, desc, onNo, onYes }) {
  if (!open) return null;
  return (
    <div className="modalBackdrop">
      <div className="modal">
        <div className="modalTitle">{title}</div>
        <div className="modalDesc">{desc}</div>
        <div className="modalActions">
          <button className="aBtn" onClick={onNo} type="button">Cancel</button>
          <button className="aBtn danger" onClick={onYes} type="button">Delete</button>
        </div>
      </div>
    </div>
  );
}

const emptyForm = () => ({
  title: "",
  content: "",
  author: "",
  date: new Date().toISOString().slice(0, 10),
  imageUrl: ""
});

export default function AdminPanel() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [author, setAuthor] = useState("");
  const [sort, setSort] = useState("date");
  const [order, setOrder] = useState("desc");

  const [loading, setLoading] = useState(false);

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm());

  const [confirmId, setConfirmId] = useState(null);
  const [snack, setSnack] = useState({ msg: "", kind: "ok" });

  const authors = useMemo(() => {
    const s = new Set(items.map((x) => x.author));
    return ["", ...Array.from(s)];
  }, [items]);

  async function load() {
    setLoading(true);
    try {
      const d = await getPosts({ page, limit: 8, search, author, sort, order });
      setItems(d.items);
      setTotalPages(d.totalPages || 1);
    } catch (e) {
      setSnack({ msg: e.message, kind: "err" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [page, sort, order]);

  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      load();
    }, 350);
    return () => clearTimeout(t);
  }, [search, author]);

  function startCreate() {
    setEditing(null);
    setForm(emptyForm());
  }

  function startEdit(p) {
    setEditing(p);
    setForm({
      title: p.title,
      content: p.content,
      author: p.author,
      date: new Date(p.date).toISOString().slice(0, 10),
      imageUrl: p.imageUrl || ""
    });
  }

  async function save() {
    try {
      const payload = {
        ...form,
        // imageUrl is where you coffee photo URL
        imageUrl: form.imageUrl ? form.imageUrl : null,
        date: new Date(form.date).toISOString()
      };

      if (editing) {
        await updatePost(editing.id, payload);
        setSnack({ msg: "✅ Post updated", kind: "ok" });
      } else {
        await createPost(payload);
        setSnack({ msg: "✅ Post created", kind: "ok" });
      }

      setEditing(null);
      setForm(emptyForm());
      await load();
    } catch (e) {
      setSnack({ msg: e.message, kind: "err" });
    }
  }

  async function doDelete(id) {
    try {
      await deletePost(id);
      setSnack({ msg: "🗑️ Post deleted", kind: "ok" });
      setConfirmId(null);
      await load();
    } catch (e) {
      setSnack({ msg: e.message, kind: "err" });
    }
  }

  return (
    <div className="adminShell">
      <aside className="side">
        <div className="sideBrand">IMAJI Admin</div>
        <a className="sideLink active" href="/admin">Posts</a>
        <a className="sideLink" href="/news">View site</a>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <div className="h2">Blog Posts</div>
            <div className="muted">Create, edit, delete, sort & filter</div>
          </div>
          <button className="aBtn primary" type="button" onClick={startCreate}>
            + New Post
          </button>
        </div>

        <div className="controls">
          <input
            className="input"
            placeholder="Search title/content/author…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select className="input" value={author} onChange={(e) => setAuthor(e.target.value)}>
            {authors.map((a) => (
              <option key={a} value={a}>
                {a ? `Author: ${a}` : "All authors"}
              </option>
            ))}
          </select>

          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="date">Sort: Date</option>
            <option value="title">Sort: Title</option>
            <option value="author">Sort: Author</option>
          </select>

          <select className="input" value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="desc">Order: Desc</option>
            <option value="asc">Order: Asc</option>
          </select>
        </div>

        <div className="card">
          {loading ? <div className="muted" style={{ padding: 14 }}>Loading…</div> : null}

          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Date</th>
                <th>Image</th>
                <th style={{ width: 170 }} />
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id}>
                  <td className="tdTitle">{p.title}</td>
                  <td>{p.author}</td>
                  <td>{new Date(p.date).toLocaleDateString()}</td>
                  <td>{p.imageUrl ? "Yes" : "No"}</td>
                  <td className="actions">
                    <button className="aBtn" type="button" onClick={() => startEdit(p)}>
                      Edit
                    </button>
                    <button className="aBtn danger" type="button" onClick={() => setConfirmId(p.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!items.length ? (
                <tr>
                  <td colSpan="5" className="muted" style={{ padding: 16 }}>
                    No posts found.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>

          <div className="pager">
            <button className="aBtn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} type="button">
              Prev
            </button>
            <div className="muted">
              Page {page} / {totalPages}
            </div>
            <button
              className="aBtn"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              type="button"
            >
              Next
            </button>
          </div>
        </div>

        <div className="formCard">
          <div className="formTitle">{editing ? "Edit Post" : "Create Post"}</div>

          <div className="grid">
            <label className="lbl">
              Title
              <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </label>

            <label className="lbl">
              Author
              <input className="input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            </label>

            <label className="lbl">
              Date
              <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </label>

            <label className="lbl">
              Image URL (optional)
              <input
                className="input"
                placeholder="PASTE YOUR COFFEE IMAGE URL HERE"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
            </label>

            <label className="lbl" style={{ gridColumn: "1 / -1" }}>
              Content
              <textarea
                className="input"
                style={{ height: 160, resize: "vertical" }}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />
            </label>
          </div>

          <div className="formActions">
            <button className="aBtn" type="button" onClick={startCreate}>
              Clear
            </button>
            <button className="aBtn primary" type="button" onClick={save}>
              {editing ? "Save Changes" : "Create Post"}
            </button>
          </div>
        </div>
      </main>

      <Confirm
        open={!!confirmId}
        title="Delete post?"
        desc="This action cannot be undone."
        onNo={() => setConfirmId(null)}
        onYes={() => doDelete(confirmId)}
      />

      <Snackbar
        msg={snack.msg}
        kind={snack.kind}
        onClose={() => setSnack({ msg: "", kind: "ok" })}
      />
    </div>
  );
}
