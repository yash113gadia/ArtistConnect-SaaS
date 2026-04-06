# ArtistConnect Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE                          │
│                   (React 18 + Vite)                         │
│                                                              │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   Browse    │  │  Artist      │  │   Booking    │        │
│  │   Artists   │  │  Details     │  │   Management │        │
│  └─────────────┘  └──────────────┘  └──────────────┘        │
└────────────────────────┬──────────────────────────┬──────────┘
                         │ HTTP/WebSocket           │
                         │ (REST API + Socket.io)   │
                         ↓                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND LAYER                              │
│              (Express.js + Node.js)                         │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           API Routes                                   │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐              │ │
│  │  │  Auth    │ │ Artists  │ │ Bookings │              │ │
│  │  └──────────┘ └──────────┘ └──────────┘              │ │
│  └────────────────────────────────────────────────────────┘ │
│                         ↓                                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │      Middleware Layer                                  │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐              │ │
│  │  │   Auth   │ │  CORS    │ │ Logging  │              │ │
│  │  └──────────┘ └──────────┘ └──────────┘              │ │
│  └────────────────────────────────────────────────────────┘ │
│                         ↓                                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │       Models & Database Operations                     │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐              │ │
│  │  │ Artist   │ │ Booking  │ │ Review   │              │ │
│  │  └──────────┘ └──────────┘ └──────────┘              │ │
│  └────────────────────────────────────────────────────────┘ │
└────────────────────────┬──────────────────────────┬──────────┘
                         │                          │
                         ↓                          ↓
                   ┌──────────────┐        ┌──────────────┐
                   │  MongoDB     │        │  Socket.io   │
                   │  Database    │        │  Real-time   │
                   └──────────────┘        └──────────────┘
```

## Data Flow

```
USER INTERACTION
      ↓
Frontend Component (React)
      ↓
State Management (Zustand)
      ↓
API Call (Axios)
      ↓
Backend Route Handler (Express)
      ↓
Authentication Middleware (JWT)
      ↓
Business Logic
      ↓
Database Query (Mongoose)
      ↓
MongoDB (Data Persistence)
      ↓
Response sent back
      ↓
Socket.io (Real-time Update)
      ↓
Frontend Component Re-renders
      ↓
UI Updates
```

## Component Hierarchy

```
App
├── Navbar
├── Router
│   ├── HomePage
│   ├── BrowseArtistsPage
│   │   ├── FilterSidebar
│   │   └── ArtistGrid
│   │       └── ArtistCard (multiple)
│   ├── ArtistDetailPage
│   │   ├── ArtistInfo
│   │   ├── Portfolio
│   │   └── BookingModal
│   ├── BookingsPage
│   │   └── BookingList
│   ├── ProfilePage
│   ├── LoginPage
│   └── SignupPage
└── Footer
```

## State Management Flow

```
useAuthStore (Authentication)
├── user: User | null
├── isAuthenticated: boolean
├── login()
├── logout()
└── setUser()

useArtistStore (Artists)
├── artists: Artist[]
├── selectedArtist: Artist | null
├── fetchArtists()
└── setSelectedArtist()

useBookingStore (Bookings)
├── bookings: Booking[]
├── currentBooking: Booking | null
├── fetchBookings()
├── createBooking()
├── updateBooking()
└── setCurrentBooking()
```

## Database Schema Relationships

```
┌─────────────────┐         ┌──────────────────┐
│   Artist        │         │    Booking       │
├─────────────────┤         ├──────────────────┤
│ id (PK)         │         │ id (PK)          │
│ name            │────┐    │ artist_id (FK)   │
│ email           │    │    │ client_id (FK)   │
│ avatar          │    │    │ service_type     │
│ bio             │    │    │ date             │
│ rating          │    │    │ status           │
│ services[]      │    │    │ amount           │
│ portfolio[]     │    └────┤ created_at       │
│ verified        │         └──────────────────┘
│ created_at      │
└─────────────────┘
                             ┌──────────────────┐
                             │    Review        │
                             ├──────────────────┤
                             │ id (PK)          │
                             │ booking_id (FK)  │
                             │ artist_id (FK)   │
                             │ client_id (FK)   │
                             │ rating           │
                             │ comment          │
                             │ created_at       │
                             └──────────────────┘
```

## Authentication Flow

```
User Action
    ↓
1. Sign Up / Login
    ↓
2. Password Hashed (bcryptjs)
    ↓
3. JWT Token Generated
    ↓
4. Token Stored in localStorage
    ↓
5. Token Sent in API Requests (Header: Authorization)
    ↓
6. Backend Verifies Token
    ↓
7. Request Processed
    ↓
8. Protected Resources Accessed
```

## Real-time Communication

```
Frontend Socket Connection
    ↓
Server Listen for Events
    ↓
booking:update
    ↓
Broadcast to Connected Clients
    ↓
Frontend Receives Update
    ↓
Re-render Component
    ↓
UI Updates in Real-time
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PRODUCTION                           │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────┐         ┌─────────────────────┐  │
│  │  Vercel/Netlify  │         │  Railway/Heroku     │  │
│  │  (Frontend)      │         │  (Backend)          │  │
│  │  - React Build   │         │  - Node.js Server   │  │
│  │  - Static CDN    │         │  - API Endpoints    │  │
│  │  - HTTPS         │         │  - WebSocket        │  │
│  └────────┬─────────┘         └────────┬────────────┘  │
│           │                            │                │
│           └────────────────┬───────────┘                │
│                            ↓                            │
│                  ┌──────────────────┐                   │
│                  │ MongoDB Atlas    │                   │
│                  │ (Cloud Database) │                   │
│                  │ - Replicated     │                   │
│                  │ - Backed up      │                   │
│                  │ - 99.99% uptime  │                   │
│                  └──────────────────┘                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

**This architecture ensures scalability, real-time updates, and secure user authentication! 🏗️**
