# Architecture Overview

## System Architecture

Simple three-tier architecture:

```
Frontend (React) ←→ Backend (Spring Boot) ←→ Database (MongoDB)
```

## Components

### Frontend
- **React 18** with Material-UI components
- **Authentication**: Login/Register with JWT tokens
- **Routing**: Public and private routes
- **API calls**: Axios for HTTP requests

### Backend  
- **Spring Boot** REST API
- **JWT Authentication** with Spring Security
- **MongoDB** integration with Spring Data
- **Password hashing** with BCrypt

### Database
- **MongoDB Atlas** cloud database
- **User collection** for storing user data
- Simple document structure

## Security
- JWT tokens for authentication
- BCrypt password hashing
- Environment variables for sensitive data
- CORS protection

## API Flow
1. User registers/logs in → Gets JWT token
2. Frontend stores token → Includes in API headers  
3. Backend validates token → Allows access to protected routes