<div align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Socket.io-4.0-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.io" />
</div>

# 🎨 ArtistConnect — Marketplace for Artists

> An Uber-like platform connecting clients with artists for creative services — music production, graphic design, photography, video editing, and more

<div align="center">
  <img src="https://img.shields.io/badge/Status-In_Development-yellow?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License" />
</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 👤 **Artist Profiles** | Create and manage professional portfolios |
| 📅 **Real-time Booking** | Browse artists and book services instantly |
| 📍 **Location Search** | Find talented artists near you |
| ⭐ **Rating & Reviews** | Community feedback system |
| 💳 **Payment Integration** | Secure payment processing |
| 🔔 **Real-time Notifications** | Instant updates via Socket.io |
| 🖼️ **Portfolio Showcase** | Upload and display artwork beautifully |

---

## 🛠️ Tech Stack

<table>
<tr>
<td>

### Frontend
- ⚛️ **React 18** + TypeScript
- 🎨 **TailwindCSS** styling
- 🔄 **React Router** navigation
- 📡 **Axios** for API calls
- ⚡ **Socket.io** real-time updates

</td>
<td>

### Backend
- 🟢 **Node.js** + Express.js
- 🍃 **MongoDB** database
- 🔑 **JWT** authentication
- ⚡ **Socket.io** real-time

</td>
</tr>
</table>

---

## 📁 Project Structure

```
ArtistConnect/
├── 📂 frontend/          # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React Context
│   │   └── services/     # API services
│   └── package.json
│
├── 📂 backend/           # Node.js + Express + MongoDB
│   ├── controllers/      # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth & validation
│   └── package.json
│
└── 📂 docs/              # Documentation
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/yash113gadia/ArtistConnect.git
cd ArtistConnect

# Install all dependencies
npm run install-all

# Configure environment variables
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env

# Start development servers
npm run dev
```

| Service | URL |
|---------|-----|
| Frontend | `http://localhost:3000` |
| Backend | `http://localhost:5000` |

---

## 🚢 Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel / Netlify |
| Backend | Railway / Heroku |
| Database | MongoDB Atlas |

---

## 📝 License

MIT © Yash Gadia
