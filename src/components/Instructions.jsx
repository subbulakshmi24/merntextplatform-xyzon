// Instructions.jsx – Rules & agreement page
import { useState } from "react";

const rules = [
  {
    icon: "📷",
    title: "Camera Access is Mandatory",
    desc: "Your camera will be active throughout the test for proctoring. Ensure good lighting."
  },
  {
    icon: "🚫",
    title: "No Tab Switching",
    desc: "Switching tabs or minimising the window will trigger a warning and may result in disqualification."
  },
  {
    icon: "⏱",
    title: "Timed Assessment",
    desc: "You have 25 minutes to answer all 25 questions. Manage your time wisely."
  },
  {
    icon: "⚡",
    title: "Auto-Submit on Timeout",
    desc: "The test will be automatically submitted when the timer reaches zero."
  },
  {
    icon: "🔒",
    title: "Fullscreen Mode",
    desc: "The test runs in fullscreen mode. Exiting fullscreen is not allowed during the exam."
  },
  {
    icon: "✅",
    title: "Single Attempt",
    desc: "This is a single-attempt test. Refreshing the page will end your session."
  }
];

export default function Instructions({ onAgree }) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="instr-wrap">
      <div className="grid-bg" />
      <div className="noise" />

      <div className="card instr-card">
        <div className="section-tag">Pre-Test Briefing</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
          Test Instructions
        </h2>
        <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 0 }}>
          Please read all rules carefully before proceeding.
        </p>

        {/* Rules list */}
        <ul className="rule-list">
          {rules.map((r, i) => (
            <li key={i} className="rule-item" style={{ animationDelay: `${i * 0.07}s` }}>
              <span className="rule-icon">{r.icon}</span>
              <div className="rule-text">
                <strong>{r.title}</strong>
                <span>{r.desc}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Agreement checkbox */}
        <div className="agree-row" onClick={() => setAgreed(a => !a)}>
          <input
            type="checkbox"
            checked={agreed}
            onChange={e => setAgreed(e.target.checked)}
            id="agree"
          />
          <label htmlFor="agree" style={{ cursor: "pointer" }}>
            I have read and agree to all the above rules and conditions.
          </label>
        </div>

        {/* CTA */}
        <button
          className="btn btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={onAgree}
          disabled={!agreed}
        >
          📷 Allow Camera &amp; Start Test
        </button>

        <p style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "var(--text3)" }}>
          Camera permission will be requested on the next screen
        </p>
      </div>
    </div>
  );
}
