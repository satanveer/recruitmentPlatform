# Recruitment Platform

A modern full-stack recruitment platform with user authentication and profile management.

## Features

- User registration and login with JWT authentication
- Professional profile management
- Secure password hashing and token-based authentication
- Responsive Material-UI design
- Real-time form validation

## Tech Stack

- **Frontend:** React 18 + Vite + Material-UI
- **Backend:** Spring Boot + Spring Security + JWT
- **Database:** MongoDB
- **Authentication:** JWT tokens with BCrypt password hashing

## Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16+) - [Download here](https://nodejs.org/)
- **Java 17+** - [Download here](https://adoptium.net/)
- **Maven 3.6+** - [Download here](https://maven.apache.org/download.cgi)
- **MongoDB** - Use [MongoDB Atlas](https://www.mongodb.com/atlas) (recommended) or local installation

## Quick Setup

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd recruitment-platform
```

### 2. Database Setup (MongoDB Atlas - Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string from "Connect" → "Connect your application"
4. Copy the connection string for the next step

### 3. Backend Configuration
```bash
cd backend

# Copy the environment template
cp .env.example .env

# Edit .env file and update these values:
# MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/recruitment_platform
# JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long

# Set environment variables (Linux/Mac)
source .env

# Install and run
mvn clean install
mvn spring-boot:run
```
✅ Backend runs on: `http://localhost:8080`

### 4. Frontend Setup (New Terminal)
```bash
cd frontend

# Install dependencies
npm install

# Start development server  
npm run dev
```
✅ Frontend runs on: `http://localhost:5173`

### 5. Open Application
Navigate to `http://localhost:5173` in your browser

## Usage

1. **Register:** Create a new account with your professional information
2. **Login:** Sign in with your credentials
3. **Profile:** View and edit your profile information

## Configuration

### Required Environment Variables

You need to set up these environment variables before running the backend:

**Create backend/.env file:**
```bash
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recruitment_platform
MONGODB_DATABASE=recruitment_platform

# JWT Security (IMPORTANT: Use a strong secret in production)
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
JWT_EXPIRATION=86400000

# CORS Settings
CORS_ORIGINS=http://localhost:5173
```

**For MongoDB Atlas:**
1. Create account and cluster at [MongoDB Atlas](https://mongodb.com/atlas)
2. Create database user and get connection string
3. Replace `username`, `password`, and `cluster` in the URI above

**For Local MongoDB:**
```bash
MONGODB_URI=mongodb://localhost:27017/recruitment_platform
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update user profile |

## Project Structure

```
recruitment-platform/
├── frontend/           # React application
│   ├── src/
│   │   ├── components/ # UI components
│   │   ├── contexts/   # Authentication context
│   │   └── services/   # API services
├── backend/            # Spring Boot application
│   └── src/main/java/com/colbin/recruitment/
│       ├── controller/ # REST controllers
│       ├── service/    # Business logic
│       └── model/      # Data models
└── docs/              # Documentation
```

## Troubleshooting

**Backend Issues:**
- Ensure Java 17+ is installed
- Check MongoDB connection string
- Verify port 8080 is available

**Frontend Issues:**
- Ensure Node.js 16+ is installed
- Try deleting `node_modules` and run `npm install` again
- Verify port 5173 is available

**Database Issues:**
- Check MongoDB Atlas connection string
- Ensure your IP is whitelisted in Atlas
- Verify database credentials

## Development

This project includes:
- JWT-based authentication
- Password encryption with BCrypt
- Input validation
- Error handling
- CORS configuration
- Professional UI with Material-UI

For detailed API documentation, see `docs/api.md`

## Technical Overview

### Architectural Choices

I went with a simple but solid architecture - React frontend talking to a Spring Boot backend with MongoDB. Why these choices?

- **React + Material-UI**: Makes the frontend look professional without spending weeks on CSS
- **Spring Boot**: Java backend that handles authentication and database stuff really well
- **MongoDB**: Perfect for user profiles since the data isn't super relational
- **JWT tokens**: Stateless authentication - no server sessions to manage

The frontend and backend are completely separate, so you could easily swap out either one later.

### Authentication & Security

Security was pretty important here, so I implemented:

- **Password hashing**: Using BCrypt so passwords are never stored in plain text
- **JWT tokens**: User logs in once, gets a token that expires in 24 hours
- **Protected routes**: Both frontend and backend check if you're authenticated
- **Input validation**: Making sure users can't send weird data that breaks things
- **CORS setup**: Only allowing requests from the frontend domain

The JWT approach means the server doesn't need to remember who's logged in - the token has all the info.

### Error Handling

I tried to make errors actually helpful instead of just crashing:

- **Frontend**: Shows user-friendly messages when things go wrong
- **Backend**: Global exception handler catches errors and returns proper HTTP status codes
- **Validation errors**: Tells you exactly which field is wrong instead of generic "bad request"
- **Authentication errors**: Clear messages about invalid credentials or expired tokens

The idea is that users should know what went wrong and how to fix it.

### Scaling & Improvements

If this was going to production, here's what I'd add:

**Short-term fixes:**
- Add API rate limiting so people can't spam requests
- Better logging to track what's happening
- Email verification for registration
- Password reset functionality

**Bigger improvements:**
- **Caching**: Redis for storing frequently accessed user data
- **Load balancing**: Multiple backend servers behind a load balancer
- **Database**: MongoDB replica sets for high availability
- **File uploads**: For profile pictures and resumes
- **Search**: Elasticsearch for finding candidates by skills

**Architecture changes:**
- Split into microservices (auth service, profile service, etc.)
- Add a message queue for background tasks
- API gateway for handling all external requests

The current setup is good for a few thousand users, but you'd want these changes for anything bigger.

## Author

Created for Colbin Full Stack Developer Assignment