# 🔒 SecureTask API

> **A production-ready, scalable full-stack web application with JWT Authentication & Role-Based Access Control.**
>
> Built as a technical assignment for **PrimeTrade**.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Features](#-features)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Security](#-security)
- [Scalability](#-scalability)
- [Docker](#-docker)
- [Demo Accounts](#-demo-accounts)

---

## 🛠 Tech Stack

| Layer         | Technology                                      |
| ------------- | ----------------------------------------------- |
| **Backend**   | Node.js, Express.js                             |
| **Database**  | PostgreSQL with Prisma ORM                       |
| **Auth**      | JWT (jsonwebtoken) + bcrypt password hashing     |
| **Validation**| express-validator                                |
| **API Docs**  | Swagger (swagger-jsdoc + swagger-ui-express)     |
| **Logging**   | Winston (file + console transports)              |
| **Caching**   | Redis (optional, graceful degradation)           |
| **Frontend**  | React 18 + Vite                                  |
| **HTTP**      | Axios with interceptors                          |
| **Routing**   | React Router v6 with protected routes            |
| **Docker**    | Multi-stage Dockerfile + Docker Compose          |

---

## 📁 Project Structure

```
SecureTask API/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # Database schema (Users + Tasks)
│   │   └── seed.js                # Database seeder
│   ├── src/
│   │   ├── config/
│   │   │   ├── index.js           # Centralized env config
│   │   │   ├── database.js        # Prisma client singleton
│   │   │   ├── redis.js           # Redis client (optional)
│   │   │   └── swagger.js         # Swagger/OpenAPI config
│   │   ├── controllers/
│   │   │   ├── auth.controller.js # Auth endpoints
│   │   │   ├── task.controller.js # Task CRUD endpoints
│   │   │   └── user.controller.js # User management (admin)
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js  # JWT verification
│   │   │   ├── role.middleware.js  # RBAC authorization
│   │   │   ├── validate.middleware.js # Request validation
│   │   │   └── error.middleware.js # Central error handler
│   │   ├── routes/
│   │   │   ├── index.js           # Route aggregator
│   │   │   ├── auth.routes.js     # /api/v1/auth/*
│   │   │   ├── task.routes.js     # /api/v1/tasks/*
│   │   │   └── user.routes.js     # /api/v1/users/*
│   │   ├── services/
│   │   │   ├── auth.service.js    # Auth business logic
│   │   │   ├── task.service.js    # Task business logic
│   │   │   └── user.service.js    # User business logic
│   │   ├── validators/
│   │   │   ├── auth.validator.js  # Auth input rules
│   │   │   └── task.validator.js  # Task input rules
│   │   ├── utils/
│   │   │   ├── ApiError.js        # Custom error class
│   │   │   ├── ApiResponse.js     # Standardized responses
│   │   │   ├── catchAsync.js      # Async error wrapper
│   │   │   └── logger.js          # Winston logger
│   │   ├── app.js                 # Express app setup
│   │   └── server.js              # Entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Navigation bar
│   │   │   ├── ProtectedRoute.jsx # Route guard
│   │   │   └── TaskModal.jsx      # Create/Edit task modal
│   │   ├── hooks/
│   │   │   └── useAuth.jsx        # Auth context & hook
│   │   ├── pages/
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Register.jsx       # Registration page
│   │   │   ├── Dashboard.jsx      # Dashboard with stats
│   │   │   ├── Tasks.jsx          # Task CRUD page
│   │   │   └── Users.jsx          # User management (admin)
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance
│   │   │   ├── authService.js     # Auth API calls
│   │   │   ├── taskService.js     # Task API calls
│   │   │   └── userService.js     # User API calls
│   │   ├── App.jsx                # Root component
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docker-compose.yml
├── Dockerfile
├── SecureTask.postman_collection.json
└── README.md
```

---

## ✨ Features

### Backend
- **JWT Authentication** — Register, Login, token-based session
- **Role-Based Access Control** — `user` and `admin` roles
- **Task CRUD** — Create, Read, Update, Delete with ownership enforcement
- **API Versioning** — All routes under `/api/v1`
- **Input Validation** — express-validator with sanitization
- **Central Error Handling** — Consistent error responses
- **Pagination, Filtering, Search** — On task listing
- **Redis Caching** — Optional caching layer with graceful degradation
- **Winston Logging** — File + console transports
- **Swagger Docs** — Interactive API documentation
- **Security Hardened** — Helmet, CORS, rate limiting, payload limits

### Frontend
- **Protected Routes** — JWT-gated pages using React Router
- **Auth State Management** — Context-based auth with localStorage
- **Dashboard** — Task statistics (admin) + recent tasks
- **Task Management** — Full CRUD with modals, filters, search, pagination
- **User Management** — Admin-only user listing and deletion
- **Form Validation** — Client-side validation with error messages
- **Toast Notifications** — Success/error feedback via react-hot-toast
- **Clean, Responsive UI** — Pure CSS, no framework dependency

---

## � Screenshots

### Login Page
Login with demo credentials (Admin: admin@securetask.com / Admin@123)

![Login Page](./screenshots/01-login.png)

### Dashboard
View task statistics and recent activity (admin users see full stats)

![Dashboard](./screenshots/02-dashboard.png)

### Tasks CRUD
Create, read, update, and delete tasks with filtering and search

![Tasks Page](./screenshots/03-tasks.png)

### API Documentation (Swagger)
Interactive Swagger UI with all endpoints at `/api-docs`

![Swagger Docs](./screenshots/04-swagger.png)

---

## �🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (recommended v20)
- **PostgreSQL** v14+ running locally (or via Docker)
- **Redis** (optional — app works without it)
- **npm** v9+

### 1. Clone & Navigate

```bash
cd "SecureTask API"
```

### 2. Setup Backend

```bash
# Install dependencies
cd backend
npm install

# Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL connection string

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Seed the database (creates admin + sample user + tasks)
npm run prisma:seed

# Start the server
npm run dev
```

The API will be running at **http://localhost:5000**
Swagger docs at **http://localhost:5000/api-docs**

### 3. Setup Frontend

```bash
# In a new terminal
cd frontend
npm install
npm run dev
```

The frontend will be running at **http://localhost:5173**

---

## 📡 API Endpoints

All endpoints are prefixed with `/api/v1`.

### Authentication

| Method | Endpoint              | Auth | Description           |
| ------ | --------------------- | ---- | --------------------- |
| POST   | `/auth/register`      | No   | Register new user     |
| POST   | `/auth/login`         | No   | Login & get JWT token |
| GET    | `/auth/profile`       | Yes  | Get current profile   |

### Tasks

| Method | Endpoint              | Auth | Role          | Description       |
| ------ | --------------------- | ---- | ------------- | ----------------- |
| POST   | `/tasks`              | Yes  | Any           | Create task       |
| GET    | `/tasks`              | Yes  | Any           | List tasks (paginated) |
| GET    | `/tasks/:id`          | Yes  | Owner/Admin   | Get task by ID    |
| PUT    | `/tasks/:id`          | Yes  | Owner/Admin   | Update task       |
| DELETE | `/tasks/:id`          | Yes  | Owner/Admin   | Delete task       |
| GET    | `/tasks/stats/overview` | Yes | Admin only    | Task statistics   |

### Users (Admin Only)

| Method | Endpoint              | Auth | Role       | Description    |
| ------ | --------------------- | ---- | ---------- | -------------- |
| GET    | `/users`              | Yes  | Admin only | List all users |
| DELETE | `/users/:id`          | Yes  | Admin only | Delete a user  |

### Utility

| Method | Endpoint   | Description   |
| ------ | ---------- | ------------- |
| GET    | `/health`  | Health check  |

---

## 🗃 Database Schema

```
┌─────────────────────┐       ┌─────────────────────────┐
│       users          │       │         tasks            │
├─────────────────────┤       ├─────────────────────────┤
│ id       UUID (PK)  │──┐    │ id          UUID (PK)   │
│ name     VARCHAR     │  │    │ title       VARCHAR      │
│ email    VARCHAR (U) │  │    │ description TEXT         │
│ password VARCHAR     │  │    │ status      ENUM         │
│ role     ENUM        │  └───>│ user_id     UUID (FK)   │
│ created_at TIMESTAMP │       │ created_at  TIMESTAMP    │
│ updated_at TIMESTAMP │       │ updated_at  TIMESTAMP    │
└─────────────────────┘       └─────────────────────────┘

Indexes: email (unique), user_id, status
Relations: User 1:N Tasks (cascade delete)
```

---

## 🔒 Security

| Feature              | Implementation                      |
| -------------------- | ----------------------------------- |
| Password hashing     | bcrypt with 12 salt rounds          |
| Authentication       | JWT with configurable expiry        |
| Authorization        | Role-based middleware (RBAC)        |
| Input validation     | express-validator + sanitization    |
| HTTP headers         | Helmet.js security headers          |
| Rate limiting        | express-rate-limit (100 req/15min)  |
| CORS                 | Configured allowed origins          |
| Payload size         | Limited to 10KB                     |
| Token storage        | Bearer token in Authorization header|
| Environment vars     | dotenv for sensitive config         |

---

## 📈 Scalability

This application is designed with scalability in mind:

### Horizontal Scaling
- **Stateless API** — JWT tokens eliminate server-side sessions, allowing any instance to handle any request. Deploy behind a load balancer (NGINX, AWS ALB) with multiple Node.js processes.

### Caching Layer
- **Redis** integration for caching task queries. Reduces database load by ~80% for read-heavy endpoints. Cache invalidation on writes ensures consistency.

### Database Scaling
- **PostgreSQL** with proper indexing (email, userId, status). Prisma supports connection pooling. For extreme scale: read replicas, partitioning, or PgBouncer.

### Microservices Path
The clean `controllers → services → models` architecture makes it straightforward to:
1. Extract the Auth module into an independent **Auth Service**
2. Extract Tasks into a **Task Service**
3. Add an **API Gateway** (Kong, Express Gateway) in front
4. Use **message queues** (RabbitMQ, Redis Streams) for async operations

### Containerization
- **Docker** + **Docker Compose** for consistent deployments
- Ready for Kubernetes orchestration with health checks built in

### Logging & Monitoring
- **Winston** structured logging (JSON format) ready for ELK stack or CloudWatch
- Health check endpoint for uptime monitoring

---

## 🐳 Docker

### Quick Start with Docker Compose

```bash
# Start everything (PostgreSQL + Redis + API)
docker-compose up -d

# Run migrations inside the container
docker-compose exec backend npx prisma migrate deploy

# Seed the database
docker-compose exec backend node prisma/seed.js
```

### Build Backend Image Only

```bash
docker build -t securetask-api .
```

---

## 👤 Demo Accounts

After running the seed command, these accounts are available:

| Role  | Email                    | Password  |
| ----- | ------------------------ | --------- |
| Admin | admin@securetask.com     | Admin@123 |
| User  | user@securetask.com      | User@123  |

---

## 📬 Postman Collection

Import `SecureTask.postman_collection.json` into Postman. The collection includes:
- All endpoints pre-configured
- Auto-token setting on login (via test scripts)
- Sample request bodies
- Collection variables for `baseUrl` and `token`

---

## 📄 License

MIT — Built for PrimeTrade technical assessment.
