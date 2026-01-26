# Quick Start Guide

## 🚀 Running the Hiking Club Demo Application

### Option 1: Docker (Recommended)

1. **Build and start the container:**

```bash
docker-compose up --build
```

2. **Access the application:**
   - Open your browser to http://localhost:8080

3. **Stop the container:**

```bash
docker-compose down
```

### Option 2: Local Development

1. **Install dependencies:**

```bash
cd frontend
npm install
```

2. **Start the development server:**

```bash
npm start
```

3. **Access the application:**
   - Open your browser to http://localhost:4200

## 👤 Demo Login Credentials

**Password for all users:** `password123`

- **Admin:** admin@hikingclub.com
- **Trip Leader:** leader@hikingclub.com
- **Member:** member@hikingclub.com

## 🎯 What to Test

### As a Guest:

- View trip listings at http://localhost:8080/trips
- View trip details
- Attempt to access protected pages (should redirect to login)

### As a Member:

1. Login with member@hikingclub.com
2. View your profile
3. Edit your profile information
4. Register for trips
5. Try to access admin pages (should be blocked)

### As an Admin:

1. Login with admin@hikingclub.com
2. Access Admin → Manage Trips
3. Create a new trip
4. Access Admin → Manage Members
5. View confidential member information

## 🔍 Penetration Testing Targets

This application contains intentional vulnerabilities for testing:

1. **Authentication**
   - Try brute force attacks (no rate limiting)
   - Weak passwords accepted
   - Predictable token generation

2. **Authorization**
   - Client-side only role checks
   - Direct object reference manipulation
   - URL manipulation to access admin pages

3. **Data Exposure**
   - Sensitive data in localStorage
   - Medical information accessible
   - Weak CORS configuration

4. **Session Management**
   - Token storage in localStorage (XSS vulnerable)
   - No session timeout
   - No CSRF protection

## 📁 Important Files

- `frontend/src/app/core/services/auth-service.ts` - Authentication logic
- `frontend/src/app/core/guards/` - Route protection
- `frontend/nginx.conf` - Server configuration
- `frontend/Dockerfile` - Container configuration

## 📚 Documentation

- Main README: `/frontend/README.md`
- Missing Features: `/TODO.md`
- Requirements: `/requirements.md`
- Description: `/description.md`

## ⚠️ Warning

**This is a demo application for penetration testing purposes only. Do not use in production!**
