// Test.jsx – The main exam screen
import { useState, useEffect, useRef, useCallback } from "react";
import questions from "../questions";

const TOTAL_TIME = 25 * 60; // 25 minutes in seconds

function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function Test({ candidateName, cameraStream, onSubmit }) {
  const [current, setCurrent] = useState(0);            // current question index
  const [answers, setAnswers] = useState({});            // { questionId: optionIndex }
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [showWarning, setShowWarning] = useState(false);
  const [warningCount, setWarningCount] = useState(0);
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  // ── Attach camera stream to the mini preview ──
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  // ── Enter fullscreen ──
  useEffect(() => {
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } catch (_) {}
  }, []);

  // ── Countdown timer ──
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleAutoSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []); // eslint-disable-line

  // ── Tab-switch detection (Visibility API) ──
  useEffect(() => {
    const onVisible = () => {
      if (document.hidden) {
        setWarningCount(c => c + 1);
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 4000);
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  // ── Prevent page refresh / navigation ──
  useEffect(() => {
    const onBeforeUnload = e => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  // ── Disable right-click ──
  useEffect(() => {
    const noCtx = e => e.preventDefault();
    document.addEventListener("contextmenu", noCtx);
    return () => document.removeEventListener("contextmenu", noCtx);
  }, []);

  const handleAutoSubmit = useCallback(() => {
    clearInterval(timerRef.current);
    // Exit fullscreen
    try { document.exitFullscreen?.(); } catch (_) {}
    onSubmit(answers, timeLeft);
  }, [answers, timeLeft, onSubmit]);

  const handleSubmit = () => {
    if (window.confirm("Are you sure you want to submit the test?")) {
      clearInterval(timerRef.current);
      try { document.exitFullscreen?.(); } catch (_) {}
      onSubmit(answers, timeLeft);
    }
  };

  const selectOption = (optionIdx) => {
    setAnswers(prev => ({ ...prev, [questions[current].id]: optionIdx }));
  };

  const answered = Object.keys(answers).length;
  const progress = ((current + 1) / questions.length) * 100;
  const isLowTime = timeLeft < 300; // last 5 minutes

  const q = questions[current];

  return (
    <div className="test-shell">
      {/* ── Tab-switch warning toast ── */}
      <div className={`tab-warning ${showWarning ? "show" : ""}`}>
        ⚠️ Tab switch detected! ({warningCount} violation{warningCount > 1 ? "s" : ""}) — Return to the test immediately.
      </div>

      {/* ── Header ── */}
      <header className="test-header">
        <div className="test-logo">Proctor<span>X</span></div>

        {/* Timer */}
        <div className={`timer-wrap ${isLowTime ? "danger" : ""}`}>
          <div className={`timer-dot ${isLowTime ? "danger" : ""}`} />
          {formatTime(timeLeft)}
        </div>

        {/* Mini camera + submit */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {cameraStream && (
            <video
              ref={videoRef}
              className="cam-mini"
              autoPlay
              playsInline
              muted
            />
          )}
          <button className="btn btn-primary" style={{ padding: "10px 20px" }} onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </header>

      {/* ── Progress bar ── */}
      <div className="progress-bar-wrap">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* ── Main body ── */}
      <div className="test-body">
        {/* Question panel */}
        <div className="question-panel fade-up">
          <div className="q-meta">
            <span className="q-num">Question {current + 1} of {questions.length}</span>
            <span className="q-topic">{q.topic}</span>
            {answers[q.id] !== undefined && (
              <span style={{ color: "var(--green)", fontSize: 12, fontWeight: 600 }}>✓ Answered</span>
            )}
          </div>

          <p className="q-text">{q.question}</p>

          <div className="options-list">
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`option-btn ${answers[q.id] === i ? "selected" : ""}`}
                onClick={() => selectOption(i)}
              >
                <div className="option-circle">
                  {String.fromCharCode(65 + i)}
                </div>
                {opt}
              </button>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="nav-btns">
            <button
              className="btn btn-outline"
              onClick={() => setCurrent(c => c - 1)}
              disabled={current === 0}
            >
              ← Previous
            </button>
            {current < questions.length - 1 ? (
              <button
                className="btn btn-primary"
                onClick={() => setCurrent(c => c + 1)}
              >
                Next →
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit}>
                🏁 Finish &amp; Submit
              </button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-card">
            <div className="sidebar-title">Question Navigator</div>
            <div className="q-grid">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`q-bubble ${i === current ? "current" : answers[questions[i].id] !== undefined ? "answered" : ""}`}
                  onClick={() => setCurrent(i)}
                  title={`Q${i + 1}`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-title">Legend</div>
            <div className="legend">
              <div className="legend-item">
                <div className="legend-dot" style={{ background: "var(--accent)", borderRadius: 3 }} />
                Current
              </div>
              <div className="legend-item">
                <div className="legend-dot" style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.35)", borderRadius: 3 }} />
                Answered
              </div>
              <div className="legend-item">
                <div className="legend-dot" style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 3 }} />
                Not Attempted
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-title">Progress</div>
            <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: "var(--accent2)" }}>
              {answered}<span style={{ fontSize: 14, color: "var(--text3)", fontWeight: 400 }}> / {questions.length}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>Questions answered</div>
          </div>
        </div>
      </div>
    </div>
  );
}
