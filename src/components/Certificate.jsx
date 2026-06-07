// Certificate.jsx – Printable certificate with PDF download
import { useRef } from "react";
import questions from "../questions";

export default function Certificate({ candidateName, answers, onBack }) {
  const certRef = useRef(null);

  // Calculate score
  const score = questions.reduce((acc, q) => {
    return answers[q.id] === q.answer ? acc + 1 : acc;
  }, 0);
  const percentage = Math.round((score / questions.length) * 100);
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric"
  });

  // ── Download as PDF using html2canvas + jsPDF ──
  const downloadPDF = async () => {
    const btn = document.getElementById("cert-dl-btn");
    const backBtn = document.getElementById("cert-back-btn");
    // Hide buttons during capture
    if (btn) btn.style.display = "none";
    if (backBtn) backBtn.style.display = "none";

    try {
      const canvas = await window.html2canvas(certRef.current, {
        scale: 2,
        backgroundColor: "#080c14",
        logging: false,
        useCORS: true
      });

      const imgData = canvas.toDataURL("image/png");
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [canvas.width / 2, canvas.height / 2]
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`${candidateName.replace(/\s+/g, "_")}_MERN_Certificate.pdf`);
    } catch (err) {
      console.error("PDF error:", err);
      alert("PDF generation failed. Please try again.");
    } finally {
      if (btn) btn.style.display = "";
      if (backBtn) backBtn.style.display = "";
    }
  };

  return (
    <div className="cert-wrap">
      <div className="grid-bg" />
      <div className="noise" />

      <div className="cert-outer">
        {/* Certificate */}
        <div id="certificate" ref={certRef}>
          {/* Decorative corners */}
          <div className="cert-corner tl" />
          <div className="cert-corner tr" />
          <div className="cert-corner bl" />
          <div className="cert-corner br" />

          <div className="cert-brand">ProctorX Certification Authority</div>
          <div className="cert-title">MERN Skill Assessment Certificate</div>
          <div className="cert-line" />

          <div className="cert-presented">This certifies that</div>
          <div className="cert-name">{candidateName}</div>

          <p className="cert-desc">
            has successfully demonstrated proficiency in the MERN stack — including
            MongoDB, Express.js, React.js, and Node.js — by completing the official
            skill assessment with a passing score.
          </p>

          {/* Score badge */}
          <div className="cert-score-badge">
            <div className="cert-score-item">
              <div className="cert-score-val">{score}/{questions.length}</div>
              <div className="cert-score-key">Score</div>
            </div>
            <div className="cert-divider" />
            <div className="cert-score-item">
              <div className="cert-score-val">{percentage}%</div>
              <div className="cert-score-key">Percentage</div>
            </div>
            <div className="cert-divider" />
            <div className="cert-score-item">
              <div className="cert-score-val" style={{ color: "var(--green)" }}>PASS</div>
              <div className="cert-score-key">Status</div>
            </div>
          </div>

          {/* Footer */}
          <div className="cert-footer">
            <div className="cert-footer-item">
              <div className="cert-footer-line" />
              <div className="cert-footer-label">Authorized Signature</div>
            </div>
            <div className="cert-seal">🏆</div>
            <div className="cert-footer-item">
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, color: "var(--text2)" }}>
                {today}
              </div>
              <div className="cert-footer-line" />
              <div className="cert-footer-label">Date of Issue</div>
            </div>
          </div>
        </div>

        {/* Action buttons (outside certificate div so they're not captured) */}
        <div className="cert-actions">
          <button
            id="cert-dl-btn"
            className="btn btn-primary"
            onClick={downloadPDF}
          >
            ⬇ Download as PDF
          </button>
          <button
            id="cert-back-btn"
            className="btn btn-outline"
            onClick={onBack}
          >
            ← Back to Results
          </button>
        </div>
      </div>
    </div>
  );
}
