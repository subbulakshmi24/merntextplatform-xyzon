// App.jsx – Main orchestrator component
import { useState } from "react";
import "./index.css";
import Home from "./components/Home";
import Instructions from "./components/Instructions";
import CameraCheck from "./components/CameraCheck";
import Test from "./components/Test";
import Result from "./components/Result";
import Certificate from "./components/Certificate";

export default function App() {
  const [stage, setStage] = useState("home");
  const [candidateName, setCandidateName] = useState("");
  const [cameraStream, setCameraStream] = useState(null);
  const [answers, setAnswers] = useState({});

  const handleStart = (name) => { setCandidateName(name); setStage("instructions"); };
  const handleAgree = () => { setStage("camera"); };
  const handleCameraReady = (stream) => { setCameraStream(stream); setStage("test"); };
  const handleSubmit = (submittedAnswers) => {
    setAnswers(submittedAnswers);
    if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());
    setStage("result");
  };
  const handleViewCertificate = () => setStage("certificate");
  const handleBackToResult = () => setStage("result");
  const handleRetry = () => { setAnswers({}); setCandidateName(""); setCameraStream(null); setStage("home"); };

  return (
    <>
      {stage === "home" && <Home onStart={handleStart} />}
      {stage === "instructions" && <Instructions onAgree={handleAgree} />}
      {stage === "camera" && <CameraCheck onCameraReady={handleCameraReady} />}
      {stage === "test" && <Test candidateName={candidateName} cameraStream={cameraStream} onSubmit={handleSubmit} />}
      {stage === "result" && <Result answers={answers} candidateName={candidateName} onViewCertificate={handleViewCertificate} onRetry={handleRetry} />}
      {stage === "certificate" && <Certificate candidateName={candidateName} answers={answers} onBack={handleBackToResult} />}
    </>
  );
}
