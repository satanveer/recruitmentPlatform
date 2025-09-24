# API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
Include JWT token in header: `Authorization: Bearer <token>`

## Endpoints

### POST /auth/register
Register new user

**Request:**
```json
{
  "firstName": "John",
  "lastName": "Doe", 
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011"
}
```

### POST /auth/login
Login user

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123" 
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

### GET /users/profile
Get user profile (requires authentication)

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011", 
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

### PUT /users/profile
Update user profile (requires authentication)

**Request:**
```json
{
  "firstName": "John",
  "lastName": "Smith"
}
```

**Response:**
```json
{
  "message": "Profile updated successfully"
}
```

## Error Responses
```json
{
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

Common status codes:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid/missing token)
- `404`: Not Found
- `500`: Server Error