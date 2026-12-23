
const DB_URL = "https://wishlist-54fb4-default-rtdb.asia-southeast1.firebasedatabase.app/";

async function db(path, data, method) {
  if (!DB_URL) throw new Error("No database URL in db.js");
  const r = await fetch(DB_URL.replace(/\/$/, "") + "/" + path + ".json",
    data === undefined ? {} : { method: method || "PUT", body: JSON.stringify(data) });
  if (!r.ok) throw new Error("Cant connect to database. Try again.");
  return r.json();
}
const okName = s => s && !/[.#$\[\]\/]/.test(s);
const idOf = s => encodeURIComponent(s.trim().toLowerCase());
