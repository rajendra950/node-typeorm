# API Reference

Complete API documentation for the Node TypeORM Enterprise Application.

## Base URL

```
http://localhost:8000
```

## Authentication

Most endpoints require JWT authentication. Include the access token in the request header:

```
x-access-token: YOUR_ACCESS_TOKEN
```

For token refresh operations, also include:

```
x-refresh-token: YOUR_REFRESH_TOKEN
```

## Response Format

All API responses follow this structure:

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": {
    // Response data
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Error details",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `429` - Too Many Requests
- `500` - Internal Server Error

---

# Authentication Endpoints

## Register User

Create a new user account.

**Endpoint:** `POST /api/auth/register`

**Authentication:** None required

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "Password123!",
  "mobileNo": "+1234567890"
}
```

**Validation Rules:**
- `firstName`: Min 2 characters
- `lastName`: Min 2 characters
- `email`: Valid email format
- `password`: Min 8 characters, must include uppercase, lowercase, number, and special character
- `mobileNo`: Min 10 digits

**Success Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "userId": "uuid",
      "firstName": "John",
      "lastName": "Doe",
      "emailId": "john@example.com",
      "mobileNo": "+1234567890",
      "isActive": true,
      "isEmailVerified": false,
      "creationDate": "2024-01-01T00:00:00.000Z",
      "modificationDate": "2024-01-01T00:00:00.000Z"
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already exists",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Login

Authenticate user and receive access tokens.

**Endpoint:** `POST /api/auth/login`

**Authentication:** None required

**Rate Limit:** 5 requests per 15 minutes per IP

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "Password123!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "userId": "uuid",
      "firstName": "John",
      "lastName": "Doe",
      "emailId": "john@example.com",
      "mobileNo": "+1234567890",
      "isActive": true,
      "isEmailVerified": false,
      "creationDate": "2024-01-01T00:00:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Refresh Token

Get a new access token using refresh token.

**Endpoint:** `POST /api/auth/refresh`

**Authentication:** Required (refresh token)

**Headers:**
```
x-refresh-token: YOUR_REFRESH_TOKEN
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Logout

Invalidate user tokens.

**Endpoint:** `POST /api/auth/logout`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": {
    "message": "Logout successful"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Get Profile

Get current user profile.

**Endpoint:** `GET /api/auth/profile`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": {
    "userId": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "emailId": "john@example.com",
    "mobileNo": "+1234567890",
    "isActive": true,
    "isEmailVerified": false,
    "creationDate": "2024-01-01T00:00:00.000Z",
    "modificationDate": "2024-01-01T00:00:00.000Z",
    "lastLogin": "2024-01-01T00:00:00.000Z"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

# User Management Endpoints

## Get All Users

Get paginated list of users with filters.

**Endpoint:** `GET /api/users`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Query Parameters:**
- `page` (optional, default: 1) - Page number
- `limit` (optional, default: 10, max: 100) - Items per page
- `search` (optional) - Search by first name
- `isActive` (optional) - Filter by active status ("true" or "false")
- `sortBy` (optional, default: "creationDate") - Sort field (creationDate, firstName, lastName, email)
- `sortOrder` (optional, default: "DESC") - Sort order (ASC or DESC)

**Example Request:**
```
GET /api/users?page=1&limit=10&search=john&isActive=true&sortBy=firstName&sortOrder=ASC
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": {
    "data": [
      {
        "userId": "uuid",
        "firstName": "John",
        "lastName": "Doe",
        "emailId": "john@example.com",
        "mobileNo": "+1234567890",
        "isActive": true,
        "isEmailVerified": false,
        "creationDate": "2024-01-01T00:00:00.000Z",
        "modificationDate": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "totalPages": 10,
      "hasNext": true,
      "hasPrev": false
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Get User by ID

Get a specific user by their ID.

**Endpoint:** `GET /api/users/:userId`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Path Parameters:**
- `userId` - UUID of the user

**Example Request:**
```
GET /api/users/123e4567-e89b-12d3-a456-426614174000
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "userId": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "emailId": "john@example.com",
    "mobileNo": "+1234567890",
    "isActive": true,
    "isEmailVerified": false,
    "creationDate": "2024-01-01T00:00:00.000Z",
    "modificationDate": "2024-01-01T00:00:00.000Z"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Create User

Create a new user (Admin operation).

**Endpoint:** `POST /api/users`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "password": "Password123!",
  "mobileNo": "+1234567891"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "userId": "uuid",
    "firstName": "Jane",
    "lastName": "Smith",
    "emailId": "jane@example.com",
    "mobileNo": "+1234567891",
    "isActive": true,
    "isEmailVerified": false,
    "creationDate": "2024-01-01T00:00:00.000Z"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Update User

Update user information.

**Endpoint:** `PUT /api/users/:userId`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Path Parameters:**
- `userId` - UUID of the user

**Request Body:** (All fields optional)
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "mobileNo": "+1234567890"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "userId": "uuid",
    "firstName": "John",
    "lastName": "Smith",
    "emailId": "john@example.com",
    "mobileNo": "+1234567890",
    "isActive": true,
    "modificationDate": "2024-01-01T00:00:00.000Z"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Delete User

Soft delete a user (deactivate).

**Endpoint:** `DELETE /api/users/:userId`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Path Parameters:**
- `userId` - UUID of the user

**Success Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "message": "User deleted successfully"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Get User Statistics

Get user statistics.

**Endpoint:** `GET /api/users/stats`

**Authentication:** Required

**Headers:**
```
x-access-token: YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User statistics fetched successfully",
  "data": {
    "totalUsers": 100,
    "activeUsers": 95,
    "inactiveUsers": 5,
    "verifiedUsers": 80,
    "unverifiedUsers": 20
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

# Utility Endpoints

## Health Check

Check if the API is running.

**Endpoint:** `GET /health`

**Authentication:** None required

**Success Response (200):**
```json
{
  "success": true,
  "message": "API is running",
  "environment": "local",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## API Information

Get API information.

**Endpoint:** `GET /`

**Authentication:** None required

**Success Response (200):**
```json
{
  "success": true,
  "message": "Welcome to Node TypeORM Enterprise API",
  "version": "1.0.0",
  "documentation": "/api-docs",
  "health": "/health"
}
```

---

# Error Handling

## Validation Errors

**Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "error": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "password",
      "message": "Password must be at least 8 characters"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Rate Limit Exceeded

**Response (429):**
```json
{
  "success": false,
  "message": "Too many requests from this IP, please try again later.",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Unauthorized

**Response (401):**
```json
{
  "success": false,
  "message": "Access token is required",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

# Testing with cURL

## Register and Login Flow

```bash
# 1. Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "Test@123",
    "mobileNo": "+1234567890"
  }'

# 2. Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@123"
  }'

# Save the accessToken from response

# 3. Get Profile
curl http://localhost:8000/api/auth/profile \
  -H "x-access-token: YOUR_ACCESS_TOKEN"

# 4. Get Users List
curl http://localhost:8000/api/users?page=1&limit=10 \
  -H "x-access-token: YOUR_ACCESS_TOKEN"
```

---

# Postman Collection

Import this JSON into Postman for easy testing:

1. Create new collection: "Node TypeORM API"
2. Set collection variables:
   - `base_url`: `http://localhost:8000`
   - `access_token`: (set after login)
   - `refresh_token`: (set after login)
3. Add requests as documented above
4. Use `{{base_url}}` and `{{access_token}}` variables

---

For interactive API documentation, visit: **http://localhost:8000/api-docs**

