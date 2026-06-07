// CameraCheck.jsx – Request & verify webcam access
import { useEffect, useRef, useState } from "react";

export default function CameraCheck({ onCameraReady }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | requesting | granted | denied

  // Request camera when component mounts
  useEffect(() => {
    requestCamera();
    return () => {
      // Cleanup: stop tracks when leaving this screen
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const requestCamera = async () => {
    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setStatus("granted");
    } catch (err) {
      console.error("Camera error:", err);
      setStatus("denied");
    }
  };

  const handleStart = () => {
    // Pass the live stream to the parent (App) so Test can reuse it
    onCameraReady(streamRef.current);
  };

  return (
    <div className="cam-wrap">
      <div className="grid-bg" />
      <div className="noise" />

      <div className="card cam-card">
        <div className="section-tag">Camera Check</div>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>
          Verify Your Camera
        </h2>
        <p style={{ color: "var(--text2)", fontSize: 14 }}>
          Ensure you're clearly visible in the preview below.
        </p>

        {/* Camera preview */}
        {status === "granted" ? (
          <div className="cam-preview-wrap">
            <video
              ref={videoRef}
              className="cam-preview"
              autoPlay
              playsInline
              muted
            />
            <div className="cam-pulse" title="Camera Active" />
          </div>
        ) : (
          <div className="cam-placeholder">
            <span>{status === "requesting" ? "⏳" : "🚫"}</span>
            <span>
              {status === "requesting"
                ? "Requesting camera access…"
                : "Camera access denied"}
            </span>
          </div>
        )}

        {/* Denied error */}
        {status === "denied" && (
          <div className="cam-error">
            ⚠️ Camera permission was denied. Please allow camera access in your
            browser settings and reload the page to continue.
          </div>
        )}

        {/* Status info */}
        {status === "granted" && (
          <p style={{ fontSize: 13, color: "var(--green)", marginBottom: 20, fontWeight: 600 }}>
            ✅ Camera is active and working correctly.
          </p>
        )}

        <button
          className="btn btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={handleStart}
          disabled={status !== "granted"}
        >
          🚀 Begin Assessment
        </button>

        {status === "denied" && (
          <button
            className="btn btn-outline"
            style={{ width: "100%", justifyContent: "center", marginTop: 12 }}
            onClick={requestCamera}
          >
            🔄 Try Again
          </button>
        )}
      </div>
    </div>
  );
}
