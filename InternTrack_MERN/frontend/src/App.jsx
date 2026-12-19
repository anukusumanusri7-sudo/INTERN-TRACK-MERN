import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/applications";

const blank = () => ({
  company: "",
  role: "",
  location: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  jobLink: "",
  notes: ""
});

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const response = await fetch(
        `${API}?search=${encodeURIComponent(search)}`
      );
      if (!response.ok) throw new Error("Unable to load applications.");
      setItems(await response.json());
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [search]);

  const shown = useMemo(
    () => filter === "All"
      ? items
      : items.filter(item => item.status === filter),
    [items, filter]
  );

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function reset() {
    setForm(blank());
    setEditing(null);
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!form.company.trim() || !form.role.trim()) {
      setError("Company and job role are required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        editing ? `${API}/${editing}` : API,
        {
          method: editing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to save.");

      setMessage(editing ? "Application updated!" : "Application added!");
      reset();
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function edit(item) {
    setEditing(item._id);
    setForm({
      company: item.company,
      role: item.role,
      location: item.location || "",
      applicationDate: item.applicationDate
        ? new Date(item.applicationDate).toISOString().slice(0, 10)
        : "",
      status: item.status,
      jobLink: item.jobLink || "",
      notes: item.notes || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id) {
    if (!window.confirm("Delete this application?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed.");

      setMessage("Application deleted.");
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function setStatus(item, status) {
    try {
      const response = await fetch(`${API}/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Update failed.");
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function count(status) {
    return items.filter(item => item.status === status).length;
  }

  return (
    <main className="wrap">
      <header className="nav">
        <div className="brand"><b>IT</b> Intern<span>Track</span></div>
        <small>STUDENT WORKSPACE</small>
      </header>

      <section className="hero">
        <div>
          <small>YOUR CAREER, ORGANISED</small>
          <h1>Keep every opportunity<br /><span>on track.</span></h1>
          <p>Track internship applications, follow your progress, and stay ready for the next step.</p>
        </div>
        <div className="hero-icon">↗</div>
      </section>

      <section className="stats">
        <Stat label="Total applications" value={items.length} />
        <Stat label="Applied" value={count("Applied")} />
        <Stat label="Interviews" value={count("Interview")} />
        <Stat label="Offers" value={count("Offer")} />
      </section>

      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}

      <section className="columns">
        <div className="panel">
          <small className="kicker">APPLICATION DETAILS</small>
          <h2>{editing ? "Edit application" : "Add an opportunity"}</h2>

          <form onSubmit={submit}>
            <label>Company name *
              <input name="company" value={form.company} onChange={change} required placeholder="e.g. TCS" />
            </label>

            <label>Job role *
              <input name="role" value={form.role} onChange={change} required placeholder="e.g. Python Developer" />
            </label>

            <div className="two">
              <label>Location
                <input name="location" value={form.location} onChange={change} placeholder="Hyderabad" />
              </label>
              <label>Applied date
                <input type="date" name="applicationDate" value={form.applicationDate} onChange={change} />
              </label>
            </div>

            <div className="two">
              <label>Status
                <select name="status" value={form.status} onChange={change}>
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
              </label>
              <label>Job link
                <input type="url" name="jobLink" value={form.jobLink} onChange={change} placeholder="https://..." />
              </label>
            </div>

            <label>Notes
              <textarea name="notes" rows="3" value={form.notes} onChange={change} placeholder="Interview date, next steps..." />
            </label>

            <div className="actions">
              <button className="primary" disabled={saving}>
                {saving ? "Saving..." : editing ? "Save changes" : "Add application"}
              </button>
              {editing && <button type="button" className="secondary" onClick={reset}>Cancel</button>}
            </div>
          </form>
        </div>

        <div className="panel">
          <div className="list-head">
            <div>
              <small className="kicker">YOUR PIPELINE</small>
              <h2>Applications</h2>
            </div>
            <span className="pill">{shown.length} records</span>
          </div>

          <div className="toolbar">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company, role, location..." />
            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
          </div>

          {loading ? <p className="empty">Loading...</p> :
            shown.length === 0 ? (
              <div className="empty">
                <b>No applications yet</b>
                <p>Add your first internship using the form.</p>
              </div>
            ) : (
              <div className="records">
                {shown.map(item => (
                  <article className="record" key={item._id}>
                    <div className="record-top">
                      <div className="avatar">{item.company.charAt(0).toUpperCase()}</div>
                      <div className="record-title">
                        <b>{item.role}</b>
                        <span>{item.company}{item.location ? ` · ${item.location}` : ""}</span>
                        <small>Applied {item.applicationDate ? new Date(item.applicationDate).toLocaleDateString() : "date not set"}</small>
                      </div>
                      <em className={`status ${item.status.toLowerCase()}`}>{item.status}</em>
                    </div>

                    {item.notes && <p className="notes">{item.notes}</p>}
                    {item.jobLink && <a href={item.jobLink} target="_blank" rel="noreferrer">View job posting ↗</a>}

                    <div className="record-actions">
                      <label>Update status
                        <select value={item.status} onChange={e => setStatus(item, e.target.value)}>
                          <option>Applied</option>
                          <option>Interview</option>
                          <option>Offer</option>
                          <option>Rejected</option>
                        </select>
                      </label>
                      <div>
                        <button type="button" onClick={() => edit(item)}>Edit</button>
                        <button type="button" className="danger" onClick={() => remove(item._id)}>Delete</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
        </div>
      </section>

      <footer>InternTrack · Built to make your internship search easier.</footer>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <article className="stat">
      <span>✦</span>
      <div><small>{label}</small><b>{value}</b></div>
    </article>
  );
}