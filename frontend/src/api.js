const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

function authHeaders() {
  const token = localStorage.getItem("token");
  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
}


export async function getPosts(params = {}) {
  const url = new URL(`${API}/posts`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).length) url.searchParams.set(k, v);
  });
  const res = await fetch(url);
  if (!res.ok) throw new Error((await res.json()).error || "Failed to load posts");
  return res.json();
}

export async function getPost(id) {
  const res = await fetch(`${API}/posts/${id}`);
  if (!res.ok) throw new Error((await res.json()).error || "Failed to load post");
  return res.json();
}

export async function createPost(data) {
  const res = await fetch(`${API}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to create post");
  return json;
}

export async function updatePost(id, data) {
  const res = await fetch(`${API}/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to update post");
  return json;
}

export async function deletePost(id) {
  const res = await fetch(`${API}/posts/${id}`, { method: "DELETE" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to delete post");
  return json;
}
