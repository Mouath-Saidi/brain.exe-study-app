<h align="center">
  <strong> Brain.exe
</h>

<p align="center">
  <img src="https://github.com/user-attachments/assets/cc9324a9-312d-43d5-9347-38ff6b4dbfa3" alt="Brain.exe Banner" width="100%">
</p>

<p align="center">
  <strong>🧠 A desktop study platform for students to learn, collaborate, track progress, and get AI-powered support.</strong>
</p>

---

## 📌 Overview

**Brain.exe** is a desktop study platform built with **Electron** that brings studying, collaboration, AI assistance, voice rooms, file sharing, and progress tracking into one focused application.

The platform is designed to help students stay organised by giving them a single workspace where they can upload resources, share work, comment, study with classmates, ask AI questions, and track their learning progress.

---

## ✨ Features

### 🔐 Authentication & Profiles

* Secure login and account access
* Student profiles
* Personalised study workspace

### 📤 Work Uploads & Sharing

* Upload notes, documents, assignments, and study resources
* Share academic material with classmates or study groups
* Keep resources organised in one desktop app

### 💬 Comments & Threads

* Comment on shared resources
* Create discussions around uploaded work
* Support collaborative feedback and study conversations

### 🎙️ Voice Study Rooms

* Join real-time voice chat rooms
* Study with classmates or project groups
* Uses WebRTC for low-latency communication

### 🤖 AI Study Assistant

* Ask study-related questions inside the app
* Get explanations, summaries, and quick academic support
* Powered by the OpenAI API

### 📚 Progress Logbook

* Track completed chapters, tasks, and milestones
* Monitor study streaks
* Keep a record of personal learning goals

### ⚡ Real-Time Updates

* Support live collaboration where needed
* Improve group study with shared activity and presence updates

---

## 🧱 Tech Stack

| Area                 | Technology                 |
| -------------------- | -------------------------- |
| 🖥️ Desktop App      | Electron.js                |
| 🎨 Frontend          | HTML, CSS, JavaScript      |
| ⚙️ Backend           | Node.js / Express.js       |
| 🗄️ Database         | PostgreSQL                 |
| 🎙️ Realtime / Voice | WebRTC                     |
| 🤖 AI                | OpenAI API                 |
| 👥 Collaboration     | GitHub, VS Code Live Share |

---

## 📁 Project Structure

```plaintext
brain-exe/
│
├── app/
│   ├── electron/          # Electron main process and desktop app startup
│   ├── renderer/          # Frontend UI, pages, assets, and styling
│   ├── services/          # API clients and external service integrations
│   ├── webrtc/            # Voice room signalling and WebRTC helpers
│   ├── db/                # Database schemas, migrations, and queries
│   ├── server/            # Node/Express backend API
│   └── shared/            # Shared utilities, constants, and types
│
├── brain-exe-banner.png   # README banner image
├── .env.example           # Example environment variables
├── package.json           # Project dependencies and scripts
└── README.md
```

---

## 🚀 Getting Started

### ✅ Requirements

Before running the project, make sure you have:

* Node.js installed
* npm or yarn installed
* PostgreSQL installed and running
* Git installed
* An OpenAI API key for AI assistant features

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/brain-exe.git
```

Move into the project folder:

```bash
cd brain-exe
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Then update the `.env` file with your own values.

---

## 🔑 Environment Variables

Example `.env` file:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/brain_exe
OPENAI_API_KEY=your_openai_api_key
JWT_SECRET=your_jwt_secret
PORT=5000
```

---

## 🗄️ Database Setup

Make sure PostgreSQL is running locally.

Create the database:

```sql
CREATE DATABASE brain_exe;
```

If the project includes migrations, run:

```bash
npm run migrate
```

---

## ▶️ Running the App

Start the backend server:

```bash
npm run server
```

Start the Electron app:

```bash
npm run dev
```

If the project uses a combined start script, run:

```bash
npm run start
```

> Note: Script names may differ depending on how the project is configured in `package.json`.

---

## 🧠 How Brain.exe Works

1. 👤 A student logs into the desktop app.
2. 📤 They upload study resources or academic work.
3. 💬 Other users can comment, discuss, and give feedback.
4. 🎙️ Students can join voice rooms for group study sessions.
5. 🤖 The AI assistant helps answer questions and explain concepts.
6. 📚 The logbook tracks study progress, streaks, and milestones.
7. 📊 Students can monitor their learning activity in one place.

---

## 🎯 Use Cases

Brain.exe can be used for:

* 📖 Personal studying
* 👥 Group study sessions
* 📝 Sharing notes and resources
* 💬 Discussing assignments
* 🎙️ Voice-based collaboration
* 🤖 AI-powered study support
* 📚 Tracking learning progress
* ✅ Staying organised during a semester

---

## 🛠️ Future Improvements

Planned improvements include:

* 🖼️ File previews
* 🔔 Notifications
* 🗓️ Calendar and deadline tracking
* 👥 Study group management
* 📊 More detailed progress analytics
* 🧠 Improved AI study tools
* 🖥️ Screen sharing in voice rooms
* 🎨 Custom themes and dark mode options
* 📌 Better resource organisation

---

## 👤 Author

**Rolande Solomons**
**Raeez Ahmed**
**Mohamed Yusuf Kathree**

---

## 📄 License

This project is course work.
