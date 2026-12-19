import { useState } from "react";
import { profile } from "../data.js";
import "../styles/contact.css";
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [note, setNote] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    if (!f.name || !f.email || !f.message) {
      setNote("Fill in your name, email and message to continue.");
      return;
    }
    const body = encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry from " + f.name)}&body=${body}`;
    setNote("Your email app should open with the message ready to send.");
  };
  return (
    <section id="contact" className="contact-wrap">
      <div className="content contact-card" data-reveal>
        <div className="contact-info">
          <h2>Let's talk</h2>
          <p className="muted">
            Reach me directly, or send a message with the form.
          </p>
          <ul>
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={`tel:+233${profile.phone.slice(1)}`}>{profile.phone}</a>
            </li>
            <li>
              <span>Location</span>
              {profile.location}
            </li>
          </ul>
        </div>
        <form className="contact-form" onSubmit={send} noValidate>
          <label>
            Name
            <input value={f.name} onChange={set("name")} autoComplete="name" />
          </label>
          <label>
            Email
            <input
              type="email"
              value={f.email}
              onChange={set("email")}
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea rows="5" value={f.message} onChange={set("message")} />
          </label>
          <button className="btn btn-primary" type="submit">
            Send message
          </button>
          <p className="form-note" role="status">
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}
