// Home.jsx – Landing / Login page
import { useState } from "react";

export default function Home({ onStart }) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (name.trim().length >= 2) onStart(name.trim());
  };

  return (
    <div className="home-wrap">
      <div className="grid-bg" />
      <div className="noise" />

      <div className="card home-card">
        {/* Logo */}
        <div className="logo-mark">
          <div className="logo-icon">🧠</div>
          <div className="logo-text">Proctor<span>X</span></div>
        </div>

        <h1 className="home-title">MERN Stack<br />Skill Assessment</h1>
        <p className="home-sub">
          Validate your proficiency in MongoDB, Express.js, React, and Node.js
          with our AI-proctored certification test.
        </p>

        {/* Name input */}
        <div className="input-group">
          <label className="input-label">Full Name</label>
          <input
            className="input-field"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            autoFocus
          />
        </div>

        <button
          className="btn btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={handleSubmit}
          disabled={name.trim().length < 2}
        >
          Continue to Instructions →
        </button>

        {/* Info badges */}
        <div className="badge-row">
          <span className="badge">📝 25 Questions</span>
          <span className="badge">⏱ 25 Minutes</span>
          <span className="badge">🎯 60% to Pass</span>
          <span className="badge">🏆 Certificate</span>
        </div>
      </div>
    </div>
  );
}
