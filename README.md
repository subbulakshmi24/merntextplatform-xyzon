# 🧠 ProctorX – MERN Skill Assessment Platform

A professional online test platform with webcam proctoring, built with React.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed

### Steps

```bash
# 1. Navigate to project folder
cd mern-test-platform

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The app opens at **http://localhost:3000**

---

## 📁 Project Structure

```
mern-test-platform/
├── public/
│   └── index.html          # HTML shell (loads fonts + CDN libs)
├── src/
│   ├── components/
│   │   ├── Home.jsx         # Login / Start page
│   │   ├── Instructions.jsx # Rules & agreement
│   │   ├── CameraCheck.jsx  # WebRTC camera verification
│   │   ├── Test.jsx         # Exam screen (timer, MCQs, sidebar)
│   │   ├── Result.jsx       # Score + topic breakdown
│   │   └── Certificate.jsx  # Downloadable PDF certificate
│   ├── questions.js         # 25 MERN MCQ questions
│   ├── App.jsx              # Main orchestrator
│   ├── index.css            # All styles (CSS variables, animations)
│   └── index.js             # React entry point
└── package.json
```

## ✨ Features

| Feature | Details |
|---|---|
| 📷 Camera Proctoring | WebRTC live feed, mini preview during test |
| ⏱ Timer | 25-minute countdown, auto-submit on timeout |
| 🚫 Tab Detection | Visibility API warns on tab switch |
| 🖥 Fullscreen | Auto-enters fullscreen during test |
| 🚫 Right-click | Disabled during test |
| 📊 Results | Score ring, topic breakdown, pass/fail |
| 🏆 Certificate | Dynamic PDF certificate for passing candidates |

## 📝 Scoring

- 25 questions × 1 mark each = 25 marks
- **Pass threshold: 60% (15/25)**
- Topics: MongoDB (5), Express.js (5), React.js (7), Node.js (6), Mixed (2)
