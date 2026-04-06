# ArtistConnect Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
# Navigate to project root
cd ArtistConnect

# Install all dependencies
npm run install-all
```

### Step 2: Setup Environment Variables

**Frontend** - Create `frontend/.env.local`:
```
VITE_API_URL=http://localhost:5000
```

**Backend** - Create `backend/.env`:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/artistconnect
JWT_SECRET=dev-secret-key-123
FRONTEND_URL=http://localhost:3000
```

### Step 3: Start MongoDB

**Option A: Local MongoDB**
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or run MongoDB in Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at [mongodb.com/cloud](https://www.mongodb.com/cloud)
- Get connection string and paste in `MONGODB_URI`

### Step 4: Start Development Servers

```bash
# From project root
npm run dev
```

This starts both:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Step 5: Test the App

1. Open http://localhost:3000 in your browser
2. Click "Sign Up"
3. Create an account
4. Browse artists
5. Book an artist

## 📂 Project Layout

```
frontend/              # React app
backend/              # Express server
package.json         # Monorepo config
DOCS.md              # Detailed documentation
```

## 🔑 Key Commands

```bash
# Development
npm run dev              # Start both apps

# Frontend only
cd frontend && npm run dev

# Backend only
cd backend && npm run dev

# Build
npm run build           # Build both
cd frontend && npm run build
cd backend && npm run build

# Production
npm start              # Start backend

# Lint
npm run lint           # Lint both
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login

### Artists
- `GET /api/artists` - List all
- `GET /api/artists/:id` - Get one

### Bookings
- `GET /api/bookings` - My bookings
- `POST /api/bookings` - Create booking
- `PATCH /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

## 🛠️ Architecture

### Frontend Stack
- React + TypeScript
- Vite (fast bundler)
- Tailwind CSS (styling)
- Zustand (state management)
- Socket.io (real-time)

### Backend Stack
- Node.js + Express
- MongoDB (database)
- JWT (auth)
- Socket.io (real-time)

## 💾 Database Structure

### Collections
- **Artists** - User profiles and artist info
- **Bookings** - Service bookings
- **Reviews** - Ratings and reviews

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `PORT=3001 npm run dev` |
| Port 5000 in use | `PORT=5001 npm run dev` |
| MongoDB won't connect | Check `MONGODB_URI` in `.env` |
| CORS error | Verify `FRONTEND_URL` in backend `.env` |

## 📖 Next Steps

1. **Read full docs**: See `DOCS.md`
2. **Customize**: Update colors in `tailwind.config.js`
3. **Add features**: Extend routes and components
4. **Deploy**: Push to Vercel (frontend) and Railway (backend)

## 🎯 Features To Try

1. ✅ Create account
2. ✅ Browse artists
3. ✅ View artist profiles
4. ✅ Make bookings
5. ✅ Manage bookings
6. ✅ Real-time updates

## 📚 Useful Links

- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Docs](https://www.typescriptlang.org)

## ❓ Need Help?

Check the detailed documentation in `DOCS.md` or `backend/README.md` and `frontend/README.md`.

---

**Happy building! 🎉**
