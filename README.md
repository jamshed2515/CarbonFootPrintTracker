# Carbon Footprint Tracker

A full-stack web application that helps users track their carbon footprint and make more sustainable choices.

## Features

- **User Authentication**: Register and login with secure JWT tokens
- **Activity Tracking**: Log daily activities (transport, electricity, food) and see their carbon impact
- **Dashboard**: View your carbon footprint summary with beautiful visualizations
- **Leaderboard**: Compare your impact with other users
- **Eco-friendly Suggestions**: Get personalized tips to reduce your carbon footprint
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Vite** for fast development and building

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CarbonFootPrintTracker
   ```

2. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit .env with your configuration
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/carbon-tracker
   JWT_SECRET=your_secure_jwt_secret_here
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Install frontend dependencies**
   ```bash
   cd ../carbon-client
   npm install
   ```

## Running the Application

### Option 1: Using the batch file (Windows)
```bash
start-dev.bat
```

### Option 2: Manual start

**Start the backend server:**
```bash
cd backend
npm run dev
```

**Start the frontend development server:**
```bash
cd carbon-client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Activities
- `POST /api/activities` - Create new activity (protected)
- `GET /api/activities` - Get user activities (protected)
- `GET /api/activities/summary` - Get activity summary (protected)

### Leaderboard
- `GET /api/leaderboard` - Get user rankings

### Suggestions
- `GET /api/suggestions` - Get eco-friendly tips

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Activity Model
```javascript
{
  user: ObjectId (ref: User),
  type: String (enum: ['transport', 'electricity', 'food']),
  amount: Number,
  carbonValue: Number (calculated),
  date: Date
}
```

## Carbon Footprint Calculations

The app uses the following carbon factors:
- **Transport**: 0.2 kg CO2 per km
- **Electricity**: 0.5 kg CO2 per kWh
- **Food**: 2.5 kg CO2 per meat meal

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
