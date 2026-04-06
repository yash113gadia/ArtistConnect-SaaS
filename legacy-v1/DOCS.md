# ArtistConnect - Uber-like Marketplace for Artists

A full-stack application connecting clients with talented artists for various creative services. Built with modern technologies for scalability, real-time features, and seamless user experience.

## 🚀 Features

### Core Features
- **Artist Discovery**: Browse and search artists by category, rating, and location
- **Real-time Booking**: Instant booking system with real-time updates via Socket.io
- **Artist Profiles**: Comprehensive profiles with portfolios, ratings, and verified badges
- **Payment Integration**: Ready for payment processing integration
- **Rating & Reviews**: Community feedback system with ratings
- **Real-time Notifications**: Live updates on booking status
- **Location-based Search**: Find artists near you

### Artist Features
- Create and manage portfolios
- Showcase services and hourly rates
- Verify account status
- Track bookings and earnings

### Client Features
- Search and filter artists
- Instant booking confirmation
- Manage bookings
- Leave reviews and ratings

## 📁 Project Structure

```
ArtistConnect/
├── frontend/                    # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page components
│   │   ├── store/              # Zustand state management
│   │   ├── types/              # TypeScript types
│   │   ├── styles/             # Global styles
│   │   ├── App.tsx             # Main app component
│   │   └── main.tsx            # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                     # Node.js + Express backend
│   ├── src/
│   │   ├── routes/             # API routes
│   │   ├── models/             # MongoDB schemas
│   │   ├── middleware/         # Custom middleware
│   │   ├── config/             # Configuration files
│   │   └── server.ts           # Express app setup
│   ├── tsconfig.json
│   └── package.json
│
├── .github/                     # GitHub configuration
├── README.md                    # This file
└── package.json               # Monorepo package.json
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Client-side routing
- **Zustand** - State management
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Socket.io** - Real-time WebSocket communication
- **CORS** - Cross-origin requests
- **TypeScript** - Type safety

## 📦 Installation

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- MongoDB (local or MongoDB Atlas)
- Git

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd ArtistConnect
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Configure environment variables**

Frontend (create `frontend/.env.local`):
```env
VITE_API_URL=http://localhost:5000
```

Backend (create `backend/.env`):
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/artistconnect
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

4. **Start development servers**
```bash
npm run dev
```

The application will start:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## 🔌 API Routes

### Authentication (`/api/auth`)
- `POST /signup` - Register new user
- `POST /login` - User login

### Artists (`/api/artists`)
- `GET /` - List all artists with filters
- `GET /:id` - Get artist details
- `PUT /:id` - Update artist profile (requires auth)

### Bookings (`/api/bookings`)
- `GET /` - Get user's bookings (requires auth)
- `POST /` - Create new booking (requires auth)
- `PATCH /:id` - Update booking (requires auth)
- `DELETE /:id` - Cancel booking (requires auth)

## 🧩 Components

### Frontend Components
- **ArtistCard** - Display artist preview
- **BookingModal** - Booking form modal
- **Navbar** - Navigation bar
- **Footer** - Footer component

### Frontend Pages
- **HomePage** - Landing page
- **BrowseArtistsPage** - Artist listing with filters
- **ArtistDetailPage** - Artist profile and booking
- **BookingsPage** - User's bookings
- **ProfilePage** - User profile (coming soon)
- **LoginPage** - User login
- **SignupPage** - User registration

## 🔐 Authentication

- JWT-based authentication
- Password hashing with bcryptjs
- Token stored in localStorage
- Protected routes require authentication middleware

## 📡 Real-time Features

Socket.io events:
- `booking:update` - Booking status updates
- `notification:send` - Real-time notifications
- `connection` - User connection
- `disconnect` - User disconnection

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Custom color palette**:
  - Primary: `#FF6B35` (Orange)
  - Secondary: `#004E89` (Blue)
  - Success: `#1B998B` (Teal)
  - Danger: `#E63946` (Red)

## 🚢 Deployment

### Frontend Deployment
- **Vercel** (recommended for Vite projects)
- **Netlify**
- **GitHub Pages**

```bash
npm run build
# Deploy dist/ folder
```

### Backend Deployment
- **Heroku**
- **Railway**
- **AWS EC2**
- **DigitalOcean**

```bash
npm run build
npm start
```

### Environment Variables for Production
Update `.env` with production values:
```env
NODE_ENV=production
MONGODB_URI=your-prod-mongodb-uri
JWT_SECRET=strong-production-secret
FRONTEND_URL=your-production-frontend-url
```

## 📝 Database Schema

### Artist Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String,
  avatar: String,
  bio: String,
  category: String,
  rating: Number,
  reviews_count: Number,
  hourly_rate: Number,
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  services: [String],
  portfolio: [{
    title: String,
    description: String,
    image_url: String,
    category: String
  }],
  verified: Boolean,
  is_artist: Boolean,
  created_at: Date,
  updated_at: Date
}
```

### Booking Collection
```javascript
{
  _id: ObjectId,
  client_id: String,
  artist_id: String,
  service_type: String,
  date: String,
  time: String,
  location: String,
  status: String ('pending', 'confirmed', 'completed', 'cancelled'),
  amount: Number,
  notes: String,
  created_at: Date,
  updated_at: Date
}
```

## 🔜 Future Enhancements

- [ ] Payment integration (Stripe/PayPal)
- [ ] Advanced map integration (Google Maps)
- [ ] Video call integration
- [ ] Messaging system
- [ ] Admin dashboard
- [ ] Advanced analytics
- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Availability calendar
- [ ] Multi-language support

## 📚 Documentation

- Frontend: See `frontend/README.md`
- Backend: See `backend/README.md`

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For MongoDB Atlas, whitelist your IP

### CORS Issues
- Verify `FRONTEND_URL` in backend `.env`
- Ensure frontend requests include credentials

### Port Already in Use
- Frontend: `PORT=3001 npm run dev` (in frontend folder)
- Backend: `PORT=5001 npm run dev` (in backend folder)

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Support

For support, email support@artistconnect.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Uber for the business model inspiration
- React and Vue communities for excellent tools
- MongoDB documentation
- All open-source contributors

---

**Happy coding! 🎨✨**
