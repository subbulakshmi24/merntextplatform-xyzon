// Result.jsx – Score display with animated ring and confetti
import { useEffect, useRef, useState } from "react";
import questions from "../questions";

const CIRCUMFERENCE = 2 * Math.PI * 45; // radius = 45

function Confetti({ count = 60 }) {
  const pieces = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: ["#3b82f6", "#60a5fa", "#f59e0b", "#10b981", "#a78bfa", "#f472b6"][i % 6],
    delay: `${Math.random() * 3}s`,
    duration: `${3 + Math.random() * 3}s`,
    size: `${6 + Math.random() * 8}px`,
    rotate: `${Math.random() * 360}deg`
  }));

  return (
    <>
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            top: "-20px",
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `rotate(${p.rotate})`
          }}
        />
      ))}
    </>
  );
}

export default function Result({ answers, candidateName, onViewCertificate, onRetry }) {
  const [animated, setAnimated] = useState(false);

  // Calculate score
  const score = questions.reduce((acc, q) => {
    return answers[q.id] === q.answer ? acc + 1 : acc;
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);
  const passed = percentage >= 60;

  // SVG ring animation
  const offset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="result-wrap">
      <div className="grid-bg" />
      <div className="noise" />

      {/* Confetti for pass */}
      {passed && <Confetti />}

      <div className="card result-card">
        {/* Score ring */}
        <div className="score-ring">
          <svg viewBox="0 0 100 100" width="160" height="160">
            <circle className="score-ring-track" cx="50" cy="50" r="45" />
            <circle
              className={`score-ring-fill ${passed ? "pass" : "fail"}`}
              cx="50" cy="50" r="45"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={animated ? offset : CIRCUMFERENCE}
              style={{ transition: "stroke-dashoffset 1.2s ease" }}
            />
          </svg>
          <div className="score-center">
            <div className="score-pct" style={{ color: passed ? "var(--green)" : "var(--red)" }}>
              {percentage}%
            </div>
            <div className="score-label">Score</div>
          </div>
        </div>

        {/* Pass / Fail badge */}
        <div className={`result-badge ${passed ? "pass" : "fail"}`}>
          {passed ? "🏆 PASS" : "❌ FAIL"}
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
          {passed ? "Congratulations!" : "Better Luck Next Time"}
        </h2>
        <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 0 }}>
          {passed
            ? `${candidateName}, you've successfully passed the MERN Skill Assessment!`
            : `${candidateName}, you need 60% to pass. Review the topics and try again.`}
        </p>

        {/* Stats */}
        <div className="result-stats">
          <div className="stat-box">
            <div className="stat-val" style={{ color: "var(--green)" }}>{score}</div>
            <div className="stat-key">Correct</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: "var(--red)" }}>{questions.length - score}</div>
            <div className="stat-key">Wrong</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: "var(--accent2)" }}>{questions.length}</div>
            <div className="stat-key">Total</div>
          </div>
        </div>

        {/* Topic breakdown */}
        <TopicBreakdown answers={answers} />

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, flexDirection: "column", marginTop: 24 }}>
          {passed && (
            <button
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={onViewCertificate}
            >
              🏅 View &amp; Download Certificate
            </button>
          )}
          <button
            className="btn btn-outline"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={onRetry}
          >
            🔄 Retake Test
          </button>
        </div>
      </div>
    </div>
  );
}

// Topic-wise breakdown
function TopicBreakdown({ answers }) {
  const topics = ["MongoDB", "Express.js", "React.js", "Node.js"];
  const breakdown = topics.map(topic => {
    const qs = questions.filter(q => q.topic === topic);
    const correct = qs.filter(q => answers[q.id] === q.answer).length;
    return { topic, correct, total: qs.length };
  });

  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text3)", marginBottom: 12 }}>
        Topic Breakdown
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {breakdown.map(b => {
          const pct = Math.round((b.correct / b.total) * 100);
          return (
            <div key={b.topic}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                <span style={{ fontWeight: 600 }}>{b.topic}</span>
                <span style={{ color: "var(--text2)" }}>{b.correct}/{b.total}</span>
              </div>
              <div style={{ height: 6, background: "var(--border)", borderRadius: 99 }}>
                <div style={{
                  height: "100%",
                  width: `${pct}%`,
                  background: pct >= 60 ? "var(--green)" : "var(--red)",
                  borderRadius: 99,
                  transition: "width 1s ease 0.3s"
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
