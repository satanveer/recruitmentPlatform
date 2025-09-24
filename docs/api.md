# API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## API Endpoints

### Authentication Endpoints

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "phoneNumber": "+1234567890",
  "position": "Software Developer",
  "company": "Tech Corp",
  "experience": 5,
  "skills": "Java, React, Node.js",
  "bio": "Experienced full-stack developer..."
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "type": "Bearer",
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "User already exists with email: john.doe@example.com"
}
```

#### POST /auth/login
Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "type": "Bearer",
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### POST /auth/validate
Validate JWT token and get user information.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "id": "60d0fe4f5311236168a109ca",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+1234567890",
    "position": "Software Developer",
    "company": "Tech Corp",
    "experience": 5,
    "skills": "Java, React, Node.js",
    "bio": "Experienced full-stack developer...",
    "createdAt": "2021-06-21T14:30:00Z",
    "updatedAt": "2021-06-21T14:30:00Z"
  }
}
```

### User Profile Endpoints

#### GET /user/profile
Get current user's profile information.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": "60d0fe4f5311236168a109ca",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+1234567890",
    "position": "Software Developer",
    "company": "Tech Corp",
    "experience": 5,
    "skills": "Java, React, Node.js",
    "bio": "Experienced full-stack developer...",
    "createdAt": "2021-06-21T14:30:00Z",
    "updatedAt": "2021-06-21T14:30:00Z"
  }
}
```

#### PUT /user/profile
Update current user's profile information.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "position": "Senior Software Developer",
  "company": "New Tech Corp",
  "experience": 6,
  "skills": "Java, React, Node.js, MongoDB",
  "bio": "Senior full-stack developer with 6 years of experience..."
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": "60d0fe4f5311236168a109ca",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+1234567890",
    "position": "Senior Software Developer",
    "company": "New Tech Corp",
    "experience": 6,
    "skills": "Java, React, Node.js, MongoDB",
    "bio": "Senior full-stack developer with 6 years of experience...",
    "createdAt": "2021-06-21T14:30:00Z",
    "updatedAt": "2021-06-21T15:45:00Z"
  }
}
```

## Error Responses

### Validation Errors (400)
```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "firstName": "First name is required",
    "email": "Please provide a valid email address"
  }
}
```

### Authentication Errors (401)
```json
{
  "success": false,
  "message": "Unauthorized: Authentication token was either missing or invalid.",
  "path": "/user/profile"
}
```

### Not Found Errors (404)
```json
{
  "success": false,
  "message": "User not found with email: nonexistent@example.com"
}
```

### Internal Server Errors (500)
```json
{
  "success": false,
  "message": "An unexpected error occurred: Database connection failed"
}
```

## Rate Limiting
Currently, no rate limiting is implemented, but it's recommended to add rate limiting for production use.

## CORS
The API supports CORS with the following configuration:
- Allowed Origins: `http://localhost:*`, `https://localhost:*`
- Allowed Methods: `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`
- Allowed Headers: `*`
- Credentials: `true`