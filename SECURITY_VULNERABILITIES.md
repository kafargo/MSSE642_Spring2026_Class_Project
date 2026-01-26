# Security Vulnerabilities Reference

This document catalogs all intentional security vulnerabilities in the application for penetration testing purposes.

## 🎯 OWASP Top 10 Mapping

### A01:2021 - Broken Access Control

#### 1. Client-Side Authorization Only

**Location:** `frontend/src/app/core/guards/admin.guard.ts`, `auth.guard.ts`

**Vulnerability:**

```typescript
// Only checks role in frontend - can be bypassed
if (authService.isAdmin()) {
  return true;
}
```

**Test:**

- Manipulate localStorage role
- Direct URL navigation
- Browser dev tools to modify signals

**Impact:** HIGH - Unauthorized access to admin features

---

#### 2. Direct Object Reference

**Location:** `frontend/src/app/core/services/user-service.ts`

**Vulnerability:**

```typescript
// No authorization check - anyone can view any user
getUserById(id: number): Observable<User | undefined> {
  const user = this.getMockUsers().find(u => u.id === id);
  return of(user).pipe(delay(200));
}
```

**Test:**

- Change user ID in API calls
- Access /profile?userId=1
- Enumerate user IDs

**Impact:** HIGH - Access to other users' sensitive data

---

#### 3. Insecure Direct Object Modification

**Location:** Profile and trip update functions

**Vulnerability:**

```typescript
// Client can modify userId to update other users
updateUser(id: number, userData: Partial<User>)
```

**Test:**

- Intercept update requests
- Modify user ID parameter
- Update other users' profiles

**Impact:** CRITICAL - Data modification without authorization

---

### A02:2021 - Cryptographic Failures

#### 4. Sensitive Data in localStorage

**Location:** `frontend/src/app/core/services/auth-service.ts`

**Vulnerability:**

```typescript
// Vulnerable: Storing sensitive data in localStorage (XSS risk)
localStorage.setItem(this.TOKEN_KEY, authResult.token);
localStorage.setItem(this.USER_KEY, JSON.stringify(authResult.user));
```

**Test:**

- XSS attacks to read localStorage
- Browser dev tools inspection
- Third-party script injection

**Impact:** HIGH - Token and user data exposure

---

#### 5. Predictable Token Generation

**Location:** `auth-service.ts`

**Vulnerability:**

```typescript
// Vulnerable: Predictable token generation
private generateMockToken(user: User): string {
  return `token_${user.id}_${Date.now()}`;
}
```

**Test:**

- Analyze token format
- Generate tokens for other users
- Token prediction attacks

**Impact:** HIGH - Session hijacking possible

---

#### 6. Medical Data Exposure

**Location:** All user data endpoints

**Vulnerability:**

```typescript
// Returns sensitive medical information to client
medicalConditions?: string;
emergencyContact?: string;
emergencyPhone?: string;
```

**Test:**

- Inspect network traffic
- Access admin member list
- View other users' profiles

**Impact:** CRITICAL - HIPAA/Privacy violation

---

### A03:2021 - Injection

#### 7. No Input Validation

**Location:** All forms and input fields

**Vulnerability:**

```typescript
// No validation on user inputs
[ngModel] = "credentials.email"[ngModel] = "credentials.password";
```

**Test:**

- SQL injection attempts (if backend existed)
- XSS payloads in text fields
- Script injection in forms

**Impact:** HIGH - If connected to real backend

---

#### 8. Unsafe Data Binding

**Location:** All template files

**Vulnerability:**

```html
<!-- Direct binding without sanitization -->
<p>{{ user()!.notes }}</p>
<div [innerHTML]="trip.description"></div>
```

**Test:**

- Inject HTML/JavaScript in text fields
- Stored XSS via notes/descriptions
- DOM-based XSS

**Impact:** HIGH - XSS attacks possible

---

### A04:2021 - Insecure Design

#### 9. No Rate Limiting

**Location:** Login and all API endpoints

**Vulnerability:**

```typescript
// No rate limiting on authentication
login(credentials: LoginRequest): Observable<AuthResponse>
```

**Test:**

- Brute force attacks
- Automated login attempts
- DDoS simulation

**Impact:** HIGH - Account takeover risk

---

#### 10. Weak Password Policy

**Location:** `auth-service.ts`

**Vulnerability:**

```typescript
// Simple password check - no complexity requirements
if (credentials.password === "password123") {
  // Login successful
}
```

**Test:**

- Common password dictionary
- Short passwords
- No special characters required

**Impact:** HIGH - Easy account compromise

---

### A05:2021 - Security Misconfiguration

#### 11. CORS Misconfiguration

**Location:** `frontend/nginx.conf`

**Vulnerability:**

```nginx
# Enable CORS for all origins (vulnerable)
add_header Access-Control-Allow-Origin *;
add_header Access-Control-Allow-Methods 'GET, POST, OPTIONS, PUT, DELETE';
```

**Test:**

- Cross-origin requests
- CSRF attacks
- Cross-site data theft

**Impact:** MEDIUM - Cross-origin attacks

---

#### 12. Weak Security Headers

**Location:** `nginx.conf`

**Vulnerability:**

```nginx
# Weak security headers
add_header X-Frame-Options "SAMEORIGIN";  # Should be DENY
# Missing: Strict-Transport-Security
# Missing: Content-Security-Policy
# Missing: X-XSS-Protection
```

**Test:**

- Clickjacking attacks
- Man-in-the-middle attacks
- XSS exploitation

**Impact:** MEDIUM - Multiple attack vectors

---

#### 13. Verbose Error Messages

**Location:** Throughout application

**Vulnerability:**

```typescript
// Detailed error messages expose system info
console.error("Error loading trip:", error);
alert("Failed to register for trip");
```

**Test:**

- Trigger errors
- Analyze error responses
- Information gathering

**Impact:** LOW - Information disclosure

---

### A07:2021 - Identification and Authentication Failures

#### 14. No Session Timeout

**Location:** `auth-service.ts`

**Vulnerability:**

```typescript
// Sessions never expire
private hasToken(): boolean {
  return !!localStorage.getItem(this.TOKEN_KEY);
}
```

**Test:**

- Leave session open indefinitely
- Use old tokens
- Session fixation

**Impact:** MEDIUM - Unauthorized access

---

#### 15. No Account Lockout

**Location:** Login component

**Vulnerability:**

```typescript
// No tracking of failed login attempts
// No account lockout after failures
```

**Test:**

- Unlimited login attempts
- Brute force attacks
- Credential stuffing

**Impact:** HIGH - Account takeover

---

#### 16. Custom Authentication Header

**Location:** `auth.interceptor.ts`

**Vulnerability:**

```typescript
// Custom header instead of standard Authorization
headers: req.headers.set("X-Auth-Token", token);
```

**Test:**

- Header manipulation
- Token interception
- Non-standard header exploitation

**Impact:** MEDIUM - Token exposure

---

### A08:2021 - Software and Data Integrity Failures

#### 17. No CSRF Protection

**Location:** All state-changing operations

**Vulnerability:**

```typescript
// No CSRF tokens on POST/PUT/DELETE
createTrip(trip: Partial<Trip>)
updateUser(id: number, userData: Partial<User>)
```

**Test:**

- CSRF attacks
- Forged requests
- Cross-site form submissions

**Impact:** HIGH - Unauthorized actions

---

#### 18. Client-Side Data Validation Only

**Location:** All forms

**Vulnerability:**

```typescript
// Validation only in frontend, no backend check
[disabled] = "!tripForm.form.valid";
```

**Test:**

- Bypass form validation
- Direct API calls
- Modified requests

**Impact:** HIGH - Invalid data submission

---

### A09:2021 - Security Logging and Monitoring Failures

#### 19. No Audit Logging

**Location:** Entire application

**Vulnerability:**

```typescript
// No logging of security events
// No authentication attempt tracking
// No access logs for sensitive data
```

**Test:**

- Unauthorized access attempts
- Data modifications
- Security events go unnoticed

**Impact:** MEDIUM - No security monitoring

---

#### 20. Console Logging of Sensitive Data

**Location:** Various services

**Vulnerability:**

```typescript
console.log(`Registering user ${userId} for trip ${tripId}`);
console.error("Error loading trip:", error);
```

**Test:**

- Check browser console
- Access logs in production
- Developer tools inspection

**Impact:** LOW - Information leakage

---

## 🧪 Testing Toolkit Recommendations

### Automated Scanners

- **OWASP ZAP** - Automated security testing
- **Burp Suite** - Manual testing and interception
- **Nikto** - Web server scanner
- **sqlmap** - SQL injection testing (if backend added)

### Browser Tools

- **Browser DevTools** - Inspect storage, network, console
- **EditThisCookie** - Cookie manipulation
- **Postman** - API testing
- **ModHeader** - Header manipulation

### Custom Scripts

```bash
# Brute force login
for i in {1..1000}; do
  curl -X POST http://localhost:8080/api/login \
    -H "Content-Type: application/json" \
    -d '{"email":"admin@hikingclub.com","password":"test'$i'"}'
done

# User enumeration
for id in {1..100}; do
  curl http://localhost:8080/api/users/$id
done
```

## 📊 Risk Assessment Matrix

| Vulnerability           | OWASP | Severity | Exploitability | Impact   |
| ----------------------- | ----- | -------- | -------------- | -------- |
| Direct Object Reference | A01   | CRITICAL | Easy           | High     |
| Medical Data Exposure   | A02   | CRITICAL | Easy           | Critical |
| No Authorization Check  | A01   | HIGH     | Easy           | High     |
| Predictable Tokens      | A02   | HIGH     | Medium         | High     |
| No Rate Limiting        | A04   | HIGH     | Easy           | High     |
| Weak Passwords          | A07   | HIGH     | Easy           | High     |
| Client-Side Auth        | A01   | HIGH     | Easy           | High     |
| localStorage Storage    | A02   | HIGH     | Medium         | High     |
| No Input Validation     | A03   | HIGH     | Medium         | High     |
| No CSRF Protection      | A08   | HIGH     | Medium         | High     |
| CORS Misconfiguration   | A05   | MEDIUM   | Medium         | Medium   |
| No Session Timeout      | A07   | MEDIUM   | Easy           | Medium   |
| Weak Security Headers   | A05   | MEDIUM   | Hard           | Medium   |
| No Audit Logging        | A09   | MEDIUM   | N/A            | Medium   |
| Verbose Errors          | A05   | LOW      | Easy           | Low      |
| Console Logging         | A09   | LOW      | Easy           | Low      |

## 🎓 Remediation Guide

### For Production Use (DO NOT deploy current version!)

1. **Authentication**
   - Implement bcrypt/Argon2 password hashing
   - Add rate limiting (express-rate-limit)
   - Use JWT with proper signing
   - Add 2FA support
   - Implement session timeout

2. **Authorization**
   - Move all checks to backend
   - Implement RBAC properly
   - Use middleware for route protection
   - Add audit logging

3. **Data Protection**
   - Use httpOnly cookies for tokens
   - Encrypt sensitive data at rest
   - Implement proper CORS policy
   - Add CSP headers
   - Use HTTPS only

4. **Input Validation**
   - Server-side validation always
   - Sanitize all inputs
   - Use parameterized queries
   - Implement rate limiting

5. **Security Headers**
   - Strict-Transport-Security
   - Content-Security-Policy
   - X-Frame-Options: DENY
   - X-Content-Type-Options: nosniff

## 📝 Testing Checklist

- [ ] Authentication bypass attempts
- [ ] Brute force attacks
- [ ] Token manipulation
- [ ] Direct object reference
- [ ] Privilege escalation
- [ ] XSS injection
- [ ] CSRF attacks
- [ ] CORS exploitation
- [ ] Session hijacking
- [ ] Data exposure analysis
- [ ] Input validation bypass
- [ ] Security header analysis
- [ ] localStorage exploitation
- [ ] Network traffic inspection
- [ ] Error message analysis

---

**Remember:** This application is intentionally vulnerable. Use it only in isolated, secure environments for testing purposes!
