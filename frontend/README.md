# Georgia Hiking Club - Demo Application

A bare-bones Angular demo application for the Georgia Hiking Club that can be used as a penetration testing target.

## 🎯 Purpose

This application is designed specifically for **penetration testing** and security training purposes. It intentionally contains common security vulnerabilities to serve as a realistic testing target.

## ⚠️ Security Notice

**DO NOT USE IN PRODUCTION!** This application contains intentional security vulnerabilities for educational and testing purposes:

- Weak authentication mechanisms
- Client-side only authorization
- Predictable tokens
- Sensitive data exposure
- Missing input validation
- CORS misconfigurations
- Insecure data storage (localStorage)
- No rate limiting
- SQL injection vectors (in mock implementation)

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- OR Node.js 20+ and npm

### Running with Docker (Recommended)

```bash
# Build and run the application
docker-compose up --build

# Access the application
# Open http://localhost:8080 in your browser
```

### Running Locally

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Access the application
# Open http://localhost:4200 in your browser
```

## 👥 Demo Credentials

All users use the password: `password123`

- **Admin:** admin@hikingclub.com
- **Trip Leader:** leader@hikingclub.com
- **Member:** member@hikingclub.com

## 🎨 Features Implemented

### Guest Access

- ✅ View all available trips
- ✅ View trip details
- ✅ See trip difficulty ratings

### Authentication

- ✅ Login page with demo credentials
- ✅ Basic session management
- ✅ Logout functionality

### Member Features

- ✅ View personal profile
- ✅ Edit profile information
- ✅ Register for trips
- ✅ View medical information (own)

### Admin/Leader Features

- ✅ Create new trips
- ✅ Manage existing trips
- ✅ View all members
- ✅ Access confidential member information
- ✅ View medical conditions and notes

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/          # Route guards
│   │   │   ├── interceptors/    # HTTP interceptors
│   │   │   ├── layout/          # Header component
│   │   │   ├── models/          # TypeScript interfaces
│   │   │   └── services/        # Business logic services
│   │   ├── features/
│   │   │   ├── admin/           # Admin components
│   │   │   ├── auth/            # Login component
│   │   │   ├── profile/         # User profile
│   │   │   └── trips/           # Trip listing & details
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── Dockerfile
├── nginx.conf
├── package.json
└── angular.json
```

## 🧪 Penetration Testing Targets

### Authentication Vulnerabilities

- Weak password requirements
- No account lockout
- Predictable session tokens
- Password visible in network requests

### Authorization Issues

- Client-side only checks
- Direct object reference vulnerabilities
- Role escalation possibilities

### Data Exposure

- Sensitive data in localStorage
- Medical information accessible to unauthorized users
- Weak CORS configuration

### Input Validation

- Missing server-side validation
- Potential XSS vectors
- SQL injection preparation points

## 🛠️ Technology Stack

- **Framework:** Angular 19
- **Language:** TypeScript 5.5
- **State Management:** Angular Signals
- **Styling:** SCSS
- **Build Tool:** Angular CLI
- **Web Server:** Nginx (in Docker)
- **Container:** Docker & Docker Compose

## 📋 API Endpoints (Mock)

All API calls are currently mocked in the frontend services:

- `POST /api/auth/login` - User authentication
- `GET /api/trips` - Get all trips
- `GET /api/trips/:id` - Get trip by ID
- `POST /api/trips/:id/register` - Register for trip
- `POST /api/trips` - Create trip (admin)
- `PUT /api/trips/:id` - Update trip (admin)
- `DELETE /api/trips/:id` - Delete trip (admin)
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user

## 🔧 Development

```bash
# Run development server
npm start

# Build for production
npm run build:prod

# Run tests
npm test

# Lint code
npm run lint
```

## 📦 Docker Commands

```bash
# Build the image
docker-compose build

# Start the container
docker-compose up

# Stop the container
docker-compose down

# View logs
docker-compose logs -f

# Rebuild and restart
docker-compose up --build --force-recreate
```

## 📝 Notes

- This is a **frontend-only** application with mock data
- No real backend API exists
- All data is stored in memory and resets on refresh
- The application uses Angular standalone components
- State management uses Angular Signals (Angular 19 feature)

## 🎓 Learning Resources

For more information about the security vulnerabilities demonstrated:

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Angular Security: https://angular.dev/best-practices/security

## 📄 License

This is a demo application for educational purposes. See LICENSE file for details.
