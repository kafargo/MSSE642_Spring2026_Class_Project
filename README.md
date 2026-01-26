# Georgia Hiking Club - Demo Application

[![Angular](https://img.shields.io/badge/Angular-19-red)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://www.docker.com/)

> ⚠️ **Warning:** This is a demo application designed for penetration testing purposes. It contains intentional security vulnerabilities and should NOT be used in production!

## 📋 Overview

A bare-bones Angular demonstration application for the Georgia Hiking Club that serves as a realistic penetration testing target. The application implements core hiking club features including trip management, member profiles, and authentication while intentionally including common security vulnerabilities for educational and security testing purposes.

## ✨ Features

- 🔓 **Guest Browsing** - View available hiking trips without authentication
- 🔐 **Authentication** - Login system with intentional vulnerabilities
- 👤 **Member Profiles** - Personal information and medical data management
- 🥾 **Trip Management** - Create, view, and register for hiking trips
- 👨‍💼 **Admin Dashboard** - Manage trips and view member information
- 🐳 **Docker Ready** - Containerized deployment with docker-compose

## 🚀 Quick Start

### Using Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd MSSE642_Spring2026_Class_Project

# Build and run
docker-compose up --build

# Access the application
open http://localhost:8080
```

### Using the Helper Script

```bash
# Make script executable (first time only)
chmod +x run.sh

# Run the script
./run.sh
```

### Manual Development Setup

```bash
cd frontend
npm install
npm start

# Access at http://localhost:4200
```

## 👥 Demo Credentials

All users use the password: **password123**

| Role        | Email                 | Access Level                |
| ----------- | --------------------- | --------------------------- |
| Admin       | admin@hikingclub.com  | Full access to all features |
| Trip Leader | leader@hikingclub.com | Create trips, view members  |
| Member      | member@hikingclub.com | Basic member features       |

## 📁 Project Structure

```
├── frontend/               # Angular 19 application
│   ├── src/app/
│   │   ├── core/          # Services, guards, interceptors
│   │   └── features/      # Feature modules (auth, trips, profile, admin)
│   ├── Dockerfile         # Container configuration
│   └── nginx.conf         # Web server configuration
├── docker-compose.yml     # Container orchestration
├── QUICKSTART.md          # Quick setup guide
├── PROJECT_SUMMARY.md     # Detailed project overview
└── TODO.md                # Missing features list
```

## 🎯 Penetration Testing Targets

This application includes intentional security vulnerabilities for testing:

### Authentication Issues

- ❌ No password complexity requirements
- ❌ No rate limiting on login attempts
- ❌ Predictable token generation
- ❌ No account lockout mechanism

### Authorization Flaws

- ❌ Client-side only role checks
- ❌ Direct object reference vulnerabilities
- ❌ Bypassable route guards

### Data Exposure

- ❌ Sensitive data in localStorage
- ❌ Medical information accessible
- ❌ Weak CORS configuration
- ❌ Missing security headers

### Session Management

- ❌ No session timeout
- ❌ XSS vulnerable storage
- ❌ No CSRF protection

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Fast setup and testing guide
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Comprehensive project overview
- **[TODO.md](TODO.md)** - Features not yet implemented
- **[frontend/README.md](frontend/README.md)** - Detailed technical documentation
- **[requirements.md](requirements.md)** - Original project requirements
- **[description.md](description.md)** - Business context and background

## 🛠️ Technology Stack

- **Framework:** Angular 19 (standalone components)
- **Language:** TypeScript 5.5
- **State Management:** Angular Signals
- **Styling:** SCSS
- **HTTP:** HttpClient with interceptors
- **Web Server:** Nginx
- **Container:** Docker & Docker Compose

## 📊 Implementation Status

| Feature             | Status | Notes                       |
| ------------------- | ------ | --------------------------- |
| Guest trip browsing | ✅     | Fully functional            |
| Authentication      | ✅     | Intentionally vulnerable    |
| Member profiles     | ✅     | With sensitive data         |
| Trip registration   | ✅     | Mock implementation         |
| Admin trip CRUD     | ✅     | Create/view/delete          |
| Admin member view   | ✅     | Access to confidential data |
| Docker deployment   | ✅     | Production-ready container  |
| Waiting list        | ❌     | See TODO.md                 |
| Payment portal      | ❌     | See TODO.md                 |
| Real backend API    | ❌     | Mock data only              |

## ⚠️ Security Disclaimer

**This application is for educational and testing purposes only!**

- Contains intentional security vulnerabilities
- Not suitable for production use
- Do not use with real user data
- Do not deploy on public networks without proper security measures

## 🧪 Testing Recommendations

1. **Authentication Testing**
   - Brute force attacks
   - Credential stuffing
   - Token manipulation

2. **Authorization Testing**
   - Privilege escalation
   - Direct object reference
   - URL manipulation

3. **Data Exposure Testing**
   - XSS attacks
   - localStorage exploitation
   - Sensitive data leakage

4. **Session Management Testing**
   - Session hijacking
   - Session fixation
   - CSRF attacks

## 🔧 Development Commands

```bash
# Install dependencies
cd frontend && npm install

# Start development server
npm start

# Build for production
npm run build:prod

# Run tests
npm test

# Build Docker image
docker-compose build

# Start container
docker-compose up

# Stop container
docker-compose down

# View logs
docker-compose logs -f
```

## 📝 What's Missing?

This demo implements core features but omits several complex features. See [TODO.md](TODO.md) for a comprehensive list of 20+ features not yet implemented, including:

- Event attendance tracking
- Waiting list management
- Member screening and banning
- Payment gateway integration
- Email notifications
- First aid certification tracking
- Real backend API with database
- And more...

## 🤝 Contributing

This is an educational project. Feel free to use it for learning and security testing purposes.

## 📄 License

See LICENSE file for details.

## 🎓 Learning Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Angular Security](https://angular.dev/best-practices/security)
- [Docker Security Best Practices](https://docs.docker.com/develop/security-best-practices/)

---

**Created for:** MSSE642 Spring 2026 Class Project  
**Purpose:** Penetration Testing Target  
**Status:** Demo/Educational  
**Last Updated:** January 2026
