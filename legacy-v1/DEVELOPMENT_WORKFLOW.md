# 🔄 ArtistConnect - Development Workflow Guide

## Getting Started with Development

### 1. Initial Setup (One time)

```bash
# Clone the repository
git clone <repository-url>
cd ArtistConnect

# Install all dependencies
npm run install-all

# Create environment files
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env

# Edit environment files with your values
# frontend/.env.local
# backend/.env
```

### 2. Starting Development

```bash
# From project root - starts both frontend and backend
npm run dev

# OR individually
cd frontend && npm run dev    # Terminal 1
cd backend && npm run dev     # Terminal 2
```

### 3. Working on Features

#### Frontend Development

```bash
cd frontend

# Development server (with HMR)
npm run dev

# Build for production
npm run build

# Preview build
npm run preview

# Linting
npm run lint

# Add new dependency
npm install <package-name>
```

**File Structure:**
```
frontend/src/
├── components/    # Reusable components
├── pages/        # Route pages
├── store/        # State management
├── types/        # TypeScript types
├── styles/       # Global CSS
├── App.tsx       # Root component
└── main.tsx      # Entry point
```

#### Backend Development

```bash
cd backend

# Development server (with auto-reload)
npm run dev

# Build TypeScript
npm run build

# Start production build
npm start

# Linting
npm run lint

# Add new dependency
npm install <package-name>
```

**File Structure:**
```
backend/src/
├── routes/       # API endpoints
├── models/       # Database schemas
├── middleware/   # Custom middleware
├── config/       # Configuration
└── server.ts     # Express app
```

## Common Development Tasks

### Adding a New Feature

#### Example: Add a messaging feature

**1. Backend - Create model**
```typescript
// backend/src/models/Message.ts
import { Schema, model } from 'mongoose';

const messageSchema = new Schema({
  sender_id: String,
  recipient_id: String,
  content: String,
  read: Boolean,
  created_at: Date
});

export default model('Message', messageSchema);
```

**2. Backend - Create route**
```typescript
// backend/src/routes/messages.ts
import { Router } from 'express';
import Message from '../models/Message.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/:id', authMiddleware, async (req, res) => {
  // Implementation
});

export default router;
```

**3. Backend - Add to server.ts**
```typescript
import messageRoutes from './routes/messages.js';
app.use('/api/messages', messageRoutes);
```

**4. Frontend - Create type**
```typescript
// frontend/src/types/index.ts
export interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  read: boolean;
  created_at: string;
}
```

**5. Frontend - Create store**
```typescript
// frontend/src/store/messageStore.ts
import { create } from 'zustand';

interface MessageStore {
  messages: Message[];
  fetchMessages: (id: string) => Promise<void>;
  sendMessage: (msg: Message) => Promise<void>;
}

export const useMessageStore = create<MessageStore>((set) => ({
  // Implementation
}));
```

**6. Frontend - Create component**
```typescript
// frontend/src/components/MessageList.tsx
import React, { useEffect } from 'react';
import { useMessageStore } from '../store/messageStore';

const MessageList: React.FC = () => {
  const { messages, fetchMessages } = useMessageStore();
  
  useEffect(() => {
    fetchMessages('user-id');
  }, []);
  
  return (
    // JSX
  );
};

export default MessageList;
```

**7. Frontend - Add page**
```typescript
// frontend/src/pages/MessagesPage.tsx
import MessageList from '../components/MessageList';

const MessagesPage: React.FC = () => {
  return <MessageList />;
};

export default MessagesPage;
```

**8. Update routing**
```typescript
// frontend/src/App.tsx
import MessagesPage from './pages/MessagesPage';

// Add to Routes
<Route path="/messages" element={<MessagesPage />} />
```

### Adding a New API Endpoint

**Pattern:**
```
1. Create route file in backend/src/routes/
2. Define API logic with error handling
3. Import and use in backend/src/server.ts
4. Create TypeScript interface in frontend/src/types/
5. Create Zustand store for state management
6. Use store in components
```

### Modifying Database Schema

```typescript
// 1. Update model in backend/src/models/
// 2. Update TypeScript interface
// 3. Migration (if needed for existing data)
// 4. Test API endpoints
// 5. Update frontend types
```

### Adding Authentication to Routes

```typescript
// Backend
import { authMiddleware } from '../middleware/auth.js';

router.get('/', authMiddleware, async (req, res) => {
  const userId = (req as any).userId;
  // Use userId in logic
});

// Frontend
const token = localStorage.getItem('token');
const response = await fetch('/api/endpoint', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## Testing Your Changes

### Manual Testing

```bash
# 1. Start both servers
npm run dev

# 2. Open frontend in browser
http://localhost:3000

# 3. Test features manually

# 4. Check backend logs in terminal
```

### API Testing

```bash
# Using curl
curl -X GET http://localhost:5000/api/health

# Using Postman
# Import API endpoints and test

# Using REST Client (VS Code extension)
# Create .rest files in backend/
```

### Database Testing

```bash
# MongoDB CLI
mongosh

# Test commands
use artistconnect
db.artists.find()
db.bookings.find()
```

## Debugging

### Frontend Debugging

```typescript
// Browser DevTools
// 1. Open http://localhost:3000
// 2. Press F12 or right-click → Inspect
// 3. Console tab for errors
// 4. Network tab to see API calls
// 5. React DevTools extension

// In code
console.log('Debug:', variable);
debugger; // Pauses execution
```

### Backend Debugging

```typescript
// Console logging
console.log('Debug:', variable);
console.error('Error:', error);

// VS Code Debugger
// Add .vscode/launch.json:
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Backend",
      "program": "${workspaceFolder}/backend/src/server.ts",
      "runtimeArgs": ["--loader", "ts-node/esm"],
      "restart": true
    }
  ]
}
```

## Code Style & Best Practices

### Frontend

```typescript
// 1. Use TypeScript types
interface Props {
  artist: Artist;
  onSelect: (artist: Artist) => void;
}

// 2. Functional components with hooks
const Component: React.FC<Props> = ({ artist, onSelect }) => {
  const [state, setState] = useState('');
  
  return (
    // JSX
  );
};

// 3. Handle errors
try {
  // Logic
} catch (error) {
  console.error('Error:', error);
  // Show error to user
}

// 4. Use Zustand for state
const { data, fetchData } = useStore();

// 5. Responsive design
<div className="grid md:grid-cols-2 lg:grid-cols-3">
```

### Backend

```typescript
// 1. Use TypeScript interfaces
interface IUser {
  _id: string;
  name: string;
  email: string;
}

// 2. Error handling middleware
router.get('/', async (req, res) => {
  try {
    // Logic
  } catch (error) {
    res.status(500).json({ error: 'Message' });
  }
});

// 3. Input validation
if (!email || !password) {
  return res.status(400).json({ error: 'Invalid input' });
}

// 4. Authentication check
router.post('/', authMiddleware, (req, res) => {
  // Protected route
});

// 5. Database operations
const data = await Model.findById(id);
if (!data) {
  return res.status(404).json({ error: 'Not found' });
}
```

## Git Workflow

```bash
# 1. Create feature branch
git checkout -b feature/new-feature

# 2. Make changes
# Edit files, commit regularly

# 3. Commit changes
git add .
git commit -m "Add new feature"

# 4. Push to remote
git push origin feature/new-feature

# 5. Create Pull Request
# On GitHub, create PR and describe changes

# 6. Merge after review
git checkout main
git merge feature/new-feature

# 7. Delete old branch
git branch -d feature/new-feature
```

## Deployment Checklist

Before deploying:

- [ ] All features tested locally
- [ ] No console errors
- [ ] Environment variables set correctly
- [ ] Database connection working
- [ ] API endpoints responding
- [ ] Frontend builds successfully
- [ ] Backend builds successfully
- [ ] Security headers configured
- [ ] HTTPS enabled
- [ ] API documentation updated

## Performance Tips

### Frontend
```typescript
// 1. Code splitting
const Component = React.lazy(() => import('./Component'));

// 2. Memoization
const MemoComponent = React.memo(Component);

// 3. useCallback
const handleClick = useCallback(() => {
  // Logic
}, [dependencies]);

// 4. Image optimization
<img src={image} alt="desc" loading="lazy" />
```

### Backend
```typescript
// 1. Database indexing
artistSchema.index({ email: 1 });

// 2. Pagination
const limit = 20;
const skip = (page - 1) * limit;
const data = await Model.find().skip(skip).limit(limit);

// 3. Caching
const cache = {};

// 4. Compression
import compression from 'compression';
app.use(compression());
```

## Useful Commands Reference

```bash
# Frontend
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview build
npm run lint             # Run linter

# Backend
npm run dev              # Start dev server with auto-reload
npm run build            # Compile TypeScript
npm start                # Run compiled build
npm run lint             # Run linter

# Both
npm install              # Install dependencies
npm update               # Update dependencies
npm audit fix            # Fix security issues

# Git
git status              # Check status
git add .               # Stage changes
git commit -m "msg"     # Commit changes
git push                # Push to remote
git pull                # Pull from remote
```

## Troubleshooting Development Issues

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in config or kill process |
| Module not found | Run `npm install` again |
| TypeScript errors | Check types and interfaces |
| Database connection fails | Check MongoDB running and URI |
| CORS error | Update FRONTEND_URL in backend .env |
| Hot reload not working | Restart dev server |
| Stale state | Clear localStorage and refresh |

## Resources

- React Docs: https://react.dev
- Express Docs: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- TypeScript: https://www.typescriptlang.org
- Tailwind CSS: https://tailwindcss.com
- Socket.io: https://socket.io/docs/

---

**Happy developing! 🚀**

For more help, see DOCS.md or PROJECT_SUMMARY.md
