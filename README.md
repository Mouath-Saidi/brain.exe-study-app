# Brain.exe — Desktop Study Platform

Brain.exe is a desktop study platform where students can upload/share work, comment, join voice chat rooms, ask AI questions, and track progress via a logbook — all in one Electron app.

## ✨ Features
- **Auth & Profiles** — secure login and user accounts
- **Work Uploads & Sharing** — submit documents, share with classmates
- **Comments & Threads** — inline and page-level discussion
- **Voice Rooms (WebRTC)** — low-latency group study calls
- **AI Assistant** — quick answers and explanations (OpenAI API)
- **Progress Logbook** — track chapters, streaks, and milestones
- **Real-time updates** — collaborative presence where it matters

## 🧱 Tech Stack
- **Frontend/Desktop:** Electron.js  
- **Backend:** Node.js (Express or similar)  
- **Database:** PostgreSQL  
- **Realtime/Media:** WebRTC  
- **AI:** OpenAI API  
- **Collab/Dev:** VS Code Live Share, GitHub  

## 📦 Project Structure (example)
```plaintext
/app
  /electron         # Electron main process, app bootstrap
  /renderer         # UI, assets
  /services         # API clients (OpenAI, storage, etc.)
  /webrtc           # signaling client & call helpers
  /db               # SQL migrations
  /server           # Node API
  /shared           # shared types, utils
.env.example
README.md

