# 📚 API Documentation - NestJS Learning Project

## Base URL
```
http://localhost:3000
```

---

## 🔐 Authentication Endpoints

### Register User
Creates a new user account and returns JWT token.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

**Notes:**
- Password must be at least 6 characters
- Email must be unique
- Automatically sends welcome email (async)

---

### Login
Authenticates user and returns JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "statusCode": 401,
  "message": "Invalid credentials"
}
```

---

## 👥 Users Endpoints

> **Note:** All user endpoints require JWT authentication.  
> Add header: `Authorization: Bearer <your_token>`

### Get All Users
Returns list of all users (without passwords).

**Endpoint:** `GET /users`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-02-02T21:00:00.000Z"
  }
]
```

---

### Get User by ID
Returns a specific user.

**Endpoint:** `GET /users/:id`

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2026-02-02T21:00:00.000Z"
}
```

**Error Response:** `404 Not Found`
```json
{
  "statusCode": 404,
  "message": "User with ID 999 not found"
}
```

---

### Update User
Updates user information.

**Endpoint:** `PATCH /users/:id`

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "createdAt": "2026-02-02T21:00:00.000Z"
}
```

---

### Delete User
Deletes a user.

**Endpoint:** `DELETE /users/:id`

**Response:** `200 OK`
```json
{
  "message": "User deleted successfully"
}
```

---

## ✅ Tasks Endpoints

> **Note:** All task endpoints require JWT authentication.  
> Tasks are scoped to the authenticated user.

### Create Task
Creates a new task for the authenticated user.

**Endpoint:** `POST /tasks`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body:**
```json
{
  "title": "Complete NestJS Tutorial",
  "description": "Learn about controllers, services, and modules",
  "status": "pending"
}
```

**Status Options:**
- `pending` (default)
- `in_progress`
- `completed`

**Response:** `201 Created`
```json
{
  "id": 1,
  "title": "Complete NestJS Tutorial",
  "description": "Learn about controllers, services, and modules",
  "status": "pending",
  "userId": 1,
  "createdAt": "2026-02-02T21:00:00.000Z",
  "updatedAt": "2026-02-02T21:00:00.000Z"
}
```

---

### Get All Tasks
Returns all tasks for the authenticated user.

**Endpoint:** `GET /tasks`

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "Complete NestJS Tutorial",
    "description": "Learn about controllers, services, and modules",
    "status": "in_progress",
    "userId": 1,
    "createdAt": "2026-02-02T21:00:00.000Z",
    "updatedAt": "2026-02-02T21:00:00.000Z"
  }
]
```

---

### Get Task by ID
Returns a specific task (only if it belongs to the authenticated user).

**Endpoint:** `GET /tasks/:id`

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Complete NestJS Tutorial",
  "description": "Learn about controllers, services, and modules",
  "status": "in_progress",
  "userId": 1,
  "createdAt": "2026-02-02T21:00:00.000Z",
  "updatedAt": "2026-02-02T21:00:00.000Z"
}
```

**Error Response:** `403 Forbidden`
```json
{
  "statusCode": 403,
  "message": "You do not have access to this task"
}
```

---

### Update Task
Updates a task (only if it belongs to the authenticated user).

**Endpoint:** `PATCH /tasks/:id`

**Request Body:**
```json
{
  "status": "completed"
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Complete NestJS Tutorial",
  "description": "Learn about controllers, services, and modules",
  "status": "completed",
  "userId": 1,
  "createdAt": "2026-02-02T21:00:00.000Z",
  "updatedAt": "2026-02-02T21:05:00.000Z"
}
```

---

### Delete Task
Deletes a task (only if it belongs to the authenticated user).

**Endpoint:** `DELETE /tasks/:id`

**Response:** `200 OK`
```json
{
  "message": "Task deleted successfully"
}
```

---

## 🧪 Testing with cURL

### 1. Register a new user
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"123456\"}"
```

### 2. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"123456\"}"
```

**Copy the `access_token` from the response!**

### 3. Create a task (replace YOUR_TOKEN)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"title\":\"My First Task\",\"description\":\"Learn NestJS\"}"
```

### 4. Get all tasks
```bash
curl http://localhost:3000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Update task status
```bash
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"status\":\"completed\"}"
```

---

## 🔧 Testing with Postman/Thunder Client

### Setup
1. Create a new request collection
2. Add environment variable: `base_url = http://localhost:3000`
3. Add environment variable: `token` (will be set after login)

### Workflow
1. **Register:** POST `{{base_url}}/auth/register`
2. **Login:** POST `{{base_url}}/auth/login`
   - Save `access_token` to `{{token}}` variable
3. **Create Task:** POST `{{base_url}}/tasks`
   - Header: `Authorization: Bearer {{token}}`
4. **Get Tasks:** GET `{{base_url}}/tasks`
   - Header: `Authorization: Bearer {{token}}`

---

## ⚠️ Error Responses

### 400 Bad Request
Invalid input data (validation failed).
```json
{
  "statusCode": 400,
  "message": ["email must be an email", "password must be longer than or equal to 6 characters"],
  "error": "Bad Request"
}
```

### 401 Unauthorized
Missing or invalid JWT token.
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 Forbidden
Trying to access resource that doesn't belong to you.
```json
{
  "statusCode": 403,
  "message": "You do not have access to this task"
}
```

### 404 Not Found
Resource doesn't exist.
```json
{
  "statusCode": 404,
  "message": "Task with ID 999 not found"
}
```

### 409 Conflict
Email already exists.
```json
{
  "statusCode": 409,
  "message": "Email already exists"
}
```

---

## 🔄 Async Processing

### Welcome Email
When a user registers, a welcome email job is automatically added to the queue and processed asynchronously.

**Check console output:**
```
=== Processing Welcome Email ===
To: test@example.com
Name: Test User
✅ Welcome email sent successfully
```

> **Note:** This is a simulated email. In production, you would integrate with a real email service (SendGrid, Mailgun, etc.).

---

## 🚀 Quick Start Guide

1. **Start the server:**
   ```bash
   npm run start:dev
   ```

2. **Register a user:**
   ```bash
   curl -X POST http://localhost:3000/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name":"John","email":"john@test.com","password":"123456"}'
   ```

3. **Login and save token:**
   ```bash
   TOKEN=$(curl -X POST http://localhost:3000/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"john@test.com","password":"123456"}' \
     | jq -r '.access_token')
   ```

4. **Create a task:**
   ```bash
   curl -X POST http://localhost:3000/tasks \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer $TOKEN" \
     -d '{"title":"Learn NestJS","description":"Complete tutorial"}'
   ```

5. **Get your tasks:**
   ```bash
   curl http://localhost:3000/tasks \
     -H "Authorization: Bearer $TOKEN"
   ```

---

## 📝 Notes for Learning

- **In-Memory Storage:** This project uses in-memory arrays for data storage. Data will be lost when the server restarts.
- **Redis Required:** Bull Queue requires Redis to be running. If Redis is not available, the app will still run but async jobs will fail.
- **CORS Enabled:** Frontend at `http://localhost:4200` can access the API.
- **Global Validation:** All DTOs are automatically validated using `class-validator`.

---

**Happy Learning! 🎓**
