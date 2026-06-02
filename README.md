# Spend — Modern Expense Tracker

A production-ready expense tracking application built with **React 19**, **Redux Toolkit**, **RTK Query**, **Supabase (PostgreSQL)**, and comprehensive error boundaries.

## 🚀 Features

### Core Functionality
- ✅ User authentication (JWT-based)
- ✅ Add, view, search, filter, and delete expenses
- ✅ Real-time expense statistics and analytics
- ✅ Monthly expense charts (last 6 months)
- ✅ Category-wise spending breakdown
- ✅ Budget tracking with alerts
- ✅ 4 stunning themes (Pearl, Midnight, Sunset, Aurora)

### Technical Highlights
- ✅ **Redux Toolkit** for state management
- ✅ **RTK Query** for server state & caching
- ✅ **Custom React Hooks** for reusable logic
- ✅ **Supabase PostgreSQL** database
- ✅ **Error Boundaries** (both client & server-side)
- ✅ **Graceful error handling** with user-friendly messages
- ✅ **Optimistic updates** for better UX
- ✅ **Responsive design** with modern UI/UX
- ✅ **Input validation** on both frontend and backend
- ✅ **Security best practices** (bcrypt, JWT, SQL injection protection)

## 📦 Tech Stack

### Frontend
- React 19 + Vite
- Redux Toolkit + RTK Query
- CSS Variables for theming
- Custom hooks for reusable logic

### Backend
- Node.js + Express
- PostgreSQL (via Supabase)
- JWT authentication
- bcrypt password hashing
- Comprehensive error handling

## 🛠 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account (free tier works)

### 1. Setup Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Get your connection details from Settings > Database
3. Run the SQL schema (see `server/database/schema.sql`)

### 2. Configure Environment

Create `server/.env`:

```env
# Supabase PostgreSQL Connection
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@[YOUR-PROJECT-REF].supabase.co:5432/postgres

# JWT Secret (change this!)
JWT_SECRET=your-super-secret-key-change-in-production-min-32-chars

# Server Config
PORT=5000
NODE_ENV=development
```

### 3. Install Dependencies

```bash
npm run install:all
```

### 4. Start Development

```bash
npm run dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5000](http://localhost:5000)

## 📁 Project Structure

```
spend-app/
├── client/              # React frontend
│   ├── src/
│   │   ├── app/         # Redux store & slices
│   │   ├── components/  # Reusable components
│   │   ├── features/    # Feature modules
│   │   ├── hooks/       # Custom React hooks
│   │   ├── pages/       # Page components
│   │   ├── services/    # RTK Query API services
│   │   ├── styles/      # Global CSS
│   │   └── utils/       # Utility functions
│   └── package.json
├── server/              # Express backend
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── database/        # DB schema & migrations
│   ├── middleware/      # Express middleware
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   └── package.json
└── package.json         # Root package
```

## 🎨 Features in Detail

### Error Boundaries
- **Client-side**: React Error Boundary catches UI errors
- **Server-side**: Global error handler with meaningful messages
- **User-friendly messages**: "Something went wrong, please retry"
- **Automatic retry**: Built-in retry mechanism for failed requests

### Custom Hooks
- `useAuth` - Authentication state & actions
- `useTheme` - Theme management
- `useDebounce` - Debounced search input
- `useLocalStorage` - Persistent local state
- `useMediaQuery` - Responsive breakpoints

### Redux Toolkit + RTK Query
- Centralized state management
- Automatic caching & invalidation
- Optimistic updates
- Loading & error states handled automatically
- Normalized data structure

### Budget Tracking
- Set monthly budget limits
- Visual progress indicators
- Budget vs actual spending comparison
- Overspending alerts

### Enhanced UI/UX
- Smooth animations and transitions
- Loading skeletons
- Toast notifications
- Empty states with helpful prompts
- Keyboard navigation support
- Mobile-responsive design

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication (7-day expiry)
- SQL injection protection (parameterized queries)
- Input validation on both frontend and backend
- CORS configuration
- Environment variable protection
- Rate limiting ready (can be added with `express-rate-limit`)

## 🚀 Deployment

### Backend (Render, Railway, etc.)
```bash
cd server
npm install
npm start
```

Set environment variables in your hosting platform.

### Frontend (Vercel, Netlify, etc.)
```bash
cd client
npm run build
```

Update `VITE_API_URL` in your build environment.

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Expenses
- `GET /api/expenses` - Get all user expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses/:id` - Get single expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Budget
- `GET /api/budget` - Get user budget
- `PUT /api/budget` - Update budget

### Health
- `GET /api/health` - Health check

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT

---

Built with ❤️ using React, Redux Toolkit, and Supabase
