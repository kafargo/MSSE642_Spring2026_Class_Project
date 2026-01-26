# Georgia Hiking Club - Demo Application Summary

## 📋 Project Overview

This is a **bare-bones demonstration application** for the Georgia Hiking Club, specifically designed as a **penetration testing target**. The application implements core features while intentionally including common security vulnerabilities for educational and testing purposes.

## ✅ What Has Been Implemented

### Core Features

#### 1. **Guest Browsing**

- Public trip listing page
- Trip detail views with full information
- No authentication required for viewing

#### 2. **Authentication System**

- Login page with form validation
- Session management using localStorage
- Three user roles: Member, Leader, Admin
- Intentionally weak security for testing purposes

#### 3. **Member Features**

- Personal profile management
- View and edit profile information
- Emergency contact information
- Medical conditions (sensitive data)
- Trip registration functionality

#### 4. **Admin/Leader Features**

- Trip management dashboard
- Create new trips with full details
- View all trips in table format
- Member management dashboard
- View all member information including sensitive data
- Access to confidential medical information

### Technical Implementation

#### Architecture

- **Frontend Framework:** Angular 19 (latest)
- **Component Style:** Standalone components
- **State Management:** Angular Signals
- **Routing:** Angular Router with lazy loading
- **Styling:** SCSS with responsive design
- **HTTP:** HttpClient with interceptors

#### Security Features (Intentionally Vulnerable)

- ✅ Basic authentication
- ⚠️ Weak password requirements
- ⚠️ Predictable token generation
- ⚠️ Client-side only authorization
- ⚠️ Sensitive data in localStorage
- ⚠️ No rate limiting
- ⚠️ CORS misconfigurations
- ⚠️ Missing input validation

#### Docker Configuration

- ✅ Multi-stage Dockerfile (build + production)
- ✅ Nginx web server configuration
- ✅ Docker Compose for easy deployment
- ✅ Optimized for container size
- ✅ Port mapping (8080:80)

## 🎯 Penetration Testing Focus Areas

### 1. Authentication Vulnerabilities

- **Weak passwords:** All users use "password123"
- **No rate limiting:** Unlimited login attempts
- **Predictable tokens:** Token format is `token_{userId}_{timestamp}`
- **No account lockout:** Failed attempts don't lock accounts

### 2. Authorization Issues

- **Client-side checks only:** Role verification happens in frontend
- **Guard bypass potential:** Angular guards can be circumvented
- **Direct object reference:** User IDs can be manipulated in requests

### 3. Data Exposure

- **localStorage usage:** Tokens and user data stored insecurely
- **Medical information:** Sensitive health data accessible to admins
- **No encryption:** Data transmitted without additional encryption
- **Verbose errors:** Error messages reveal system information

### 4. Session Management

- **No timeout:** Sessions never expire
- **XSS vulnerable:** localStorage accessible via JavaScript
- **No CSRF protection:** No token validation for state changes

### 5. Network Security

- **Weak CORS:** Allows all origins
- **Missing security headers:** Minimal CSP, no HSTS
- **Custom auth header:** Uses non-standard X-Auth-Token

## 📂 Project Structure

```
MSSE642_Spring2026_Class_Project/
├── frontend/                          # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── guards/           # Auth & admin guards
│   │   │   │   ├── interceptors/     # HTTP auth interceptor
│   │   │   │   ├── layout/           # Header component
│   │   │   │   ├── models/           # TypeScript interfaces
│   │   │   │   └── services/         # Auth, Trip, User services
│   │   │   ├── features/
│   │   │   │   ├── admin/            # Admin trip & member mgmt
│   │   │   │   ├── auth/             # Login component
│   │   │   │   ├── profile/          # User profile component
│   │   │   │   └── trips/            # Trip list & detail
│   │   │   ├── app.component.ts
│   │   │   └── app.routes.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.scss
│   ├── Dockerfile                     # Container build config
│   ├── nginx.conf                     # Web server config
│   ├── package.json                   # Dependencies
│   ├── angular.json                   # Angular config
│   └── README.md                      # Detailed docs
├── docker-compose.yml                 # Container orchestration
├── QUICKSTART.md                      # Quick start guide
├── TODO.md                            # Missing features list
├── requirements.md                    # Original requirements
└── description.md                     # Project description
```

## 🚀 Getting Started

### Quick Start (Docker)

```bash
# Build and run
docker-compose up --build

# Access at http://localhost:8080
```

### Development Mode

```bash
cd frontend
npm install
npm start

# Access at http://localhost:4200
```

### Demo Credentials

- **Admin:** admin@hikingclub.com / password123
- **Leader:** leader@hikingclub.com / password123
- **Member:** member@hikingclub.com / password123

## 📊 Feature Coverage

| Requirement         | Status             | Notes                    |
| ------------------- | ------------------ | ------------------------ |
| Guest browsing      | ✅ Implemented     | View trips without login |
| Authentication      | ✅ Implemented     | Intentionally weak       |
| Member profiles     | ✅ Implemented     | Edit own profile         |
| Trip registration   | ✅ Implemented     | Mock implementation      |
| Admin trip CRUD     | ✅ Implemented     | Create/view/delete trips |
| Admin member view   | ✅ Implemented     | Access sensitive data    |
| Docker deployment   | ✅ Implemented     | docker-compose ready     |
| Waiting list        | ❌ Not implemented | See TODO.md              |
| Attendance tracking | ❌ Not implemented | See TODO.md              |
| Payment portal      | ❌ Not implemented | See TODO.md              |
| Email notifications | ❌ Not implemented | See TODO.md              |
| Real backend API    | ❌ Not implemented | Mock data only           |

## ⚠️ Important Notes

### For Penetration Testing

1. **Intended Use:** This app is designed for security testing
2. **Vulnerabilities:** Intentionally includes common security flaws
3. **No Backend:** All data is mocked in frontend services
4. **Reset on Refresh:** Changes don't persist (no database)

### Not Suitable For

- ❌ Production deployment
- ❌ Real user data
- ❌ Payment processing
- ❌ Compliance-required environments

### What's Missing

See [TODO.md](TODO.md) for comprehensive list of unimplemented features including:

- Event attendance tracking
- Waiting list management
- Member screening and banning
- Payment integration
- Real backend API
- Email notifications
- First aid certification tracking
- And more...

## 🛠️ Technology Choices

### Why Angular?

- Modern, enterprise-grade framework
- Strong TypeScript support
- Built-in security features (that we intentionally weakened)
- Component-based architecture
- Excellent testing support

### Why Signals?

- Latest Angular feature (v19)
- Reactive state management
- Better performance than observables for local state
- Simpler mental model

### Why Docker?

- Consistent deployment environment
- Easy to spin up for testing
- Isolated from host system
- Production-like setup

### Why Nginx?

- Industry-standard web server
- Efficient static file serving
- Easy configuration
- Small container size

## 📚 Documentation Files

- **[QUICKSTART.md](QUICKSTART.md)** - Fast setup guide
- **[frontend/README.md](frontend/README.md)** - Detailed technical docs
- **[TODO.md](TODO.md)** - Missing features (20+ items)
- **[requirements.md](requirements.md)** - Original requirements
- **[description.md](description.md)** - Business context

## 🎓 Learning Outcomes

This demo demonstrates:

1. Modern Angular development patterns
2. Standalone component architecture
3. Signal-based state management
4. Docker containerization
5. Common security vulnerabilities
6. Penetration testing targets
7. OWASP Top 10 examples

## 🔐 Security Vulnerabilities Summary

| Vulnerability Type        | OWASP Category | Location           | Testing Approach                 |
| ------------------------- | -------------- | ------------------ | -------------------------------- |
| Weak authentication       | A07:2021       | auth-service.ts    | Brute force, credential stuffing |
| Client-side authorization | A01:2021       | Guards             | Direct URL manipulation          |
| Sensitive data exposure   | A02:2021       | localStorage       | XSS, browser inspection          |
| Predictable tokens        | A02:2021       | auth-service.ts    | Token generation analysis        |
| Missing rate limiting     | A04:2021       | All endpoints      | Automated attack simulation      |
| Insecure CORS             | A05:2021       | nginx.conf         | Cross-origin requests            |
| No input validation       | A03:2021       | All forms          | SQL injection, XSS attempts      |
| Direct object reference   | A01:2021       | User/Trip services | ID manipulation                  |

## ✅ Next Steps

### For Penetration Testing

1. Deploy using Docker: `docker-compose up --build`
2. Access at http://localhost:8080
3. Review security vulnerabilities in code
4. Use testing tools (Burp Suite, OWASP ZAP, etc.)
5. Document findings

### For Development

1. Implement real backend API (Node.js/Express, Django, etc.)
2. Add proper authentication (JWT, OAuth)
3. Implement server-side validation
4. Add missing features from TODO.md
5. Harden security configurations

## 📝 License & Usage

This is a demonstration application for educational purposes. See LICENSE file for details.

**WARNING:** Do not deploy this application with real user data or in production environments!

---

**Created:** January 2026  
**Purpose:** Penetration testing target  
**Status:** Demo/Educational  
**Security:** Intentionally vulnerable
