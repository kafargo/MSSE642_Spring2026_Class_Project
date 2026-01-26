# TODO: Features Remaining to Implement

This document outlines features from the original requirements that are **not yet implemented** in this demo application. These features were omitted to keep the demo simple and focused on being a penetration testing target.

## 🔴 High Priority Features (Core Business Logic)

### 1. Event Attendance Tracking

**Status:** Not Implemented

**Requirements:**

- Leaders need ability to mark participants as:
  - "Finish" - Completed the hike
  - "Did not Finish" (DNF) - Started but didn't complete
  - "No Show" - Registered but didn't attend
- This data should be stored in member history
- Leaders should be able to add notes about participant performance

**Impact:** This is critical for the club's ability to screen members for appropriate difficulty levels and manage no-show problems.

**Complexity:** Medium - Requires new data models and UI for post-trip reporting

### 2. Waiting List Management

**Status:** Not Implemented

**Requirements:**

- When trips reach max capacity, additional registrations go to waiting list
- System should automatically move waitlist members to active when spots open
- Members should be notified of their waitlist position
- Leaders can manually manage waitlist order

**Impact:** Essential for managing popular trips and dealing with no-shows

**Complexity:** Medium - Requires queue management logic and notification system

### 3. Member Screening for Events

**Status:** Not Implemented

**Requirements:**

- Leaders can review member history before approving registration
- Leaders can reject registrations with reasons
- System shows member's past performance (Finish/DNF/No Show ratio)
- Automatic screening rules based on difficulty and fitness level

**Impact:** Addresses safety concerns and ensures appropriate trip matching

**Complexity:** High - Requires approval workflow and business rule engine

### 4. Member Banning System

**Status:** Not Implemented

**Requirements:**

- Administrators can ban members for policy violations
- Banned members cannot register for new events
- Temporary vs permanent bans
- Ban history and reasons tracked

**Impact:** Important for club governance and safety

**Complexity:** Medium - Requires status tracking and access control updates

---

## 🟡 Medium Priority Features (Payment & Finance)

### 5. Payment Portal Integration

**Status:** Not Implemented

**Requirements:**

- Members can pay through integrated payment gateway
- Support for membership dues (annual)
- Support for paid excursion fees
- Payment history visible to members
- Payment deadlines with automated reminders

**Impact:** Critical for paid events and membership management

**Complexity:** High - Requires payment gateway integration (Stripe/PayPal), PCI compliance, financial reporting

### 6. Payment Reports for Leaders

**Status:** Not Implemented

**Requirements:**

- Leaders can see who has/hasn't paid for paid trips
- Ability to drop members who missed payment deadlines
- Automated refund processing
- Move waitlist members when paid spots open
- Export financial reports

**Impact:** Essential for managing paid excursions

**Complexity:** High - Requires financial tracking, reporting, and workflow automation

### 7. Treasury Portal

**Status:** Not Implemented

**Requirements:**

- Separate admin area for financial management
- Track income from dues and events
- Track expenses and reimbursements
- Financial reporting for officers
- Budget tracking

**Impact:** Required for non-profit financial management

**Complexity:** Very High - Full accounting system with reports and compliance features

---

## 🟢 Lower Priority Features (Enhancements)

### 8. Email Notifications

**Status:** Not Implemented

**Requirements:**

- Registration confirmations
- Trip reminders (24-48 hours before)
- Waitlist status updates
- Payment reminders
- Trip cancellation notices
- New trip announcements

**Impact:** Improves member communication and reduces no-shows

**Complexity:** Medium - Requires email service integration and templating

### 9. Password Security Enhancements

**Status:** Intentionally Weak (for pen testing)

**Requirements:**

- Complex password requirements (min length, special chars, etc.)
- Password hashing (bcrypt/Argon2)
- Account lockout after failed attempts
- Two-factor authentication (2FA)
- Password reset via email
- Session timeout

**Impact:** Critical for production security

**Complexity:** Medium - Standard security practices

### 10. First Aid Certification Tracking for Leaders

**Status:** Not Implemented

**Requirements:**

- Leaders must upload First Aid certification
- Track certification expiration dates
- Alert leaders when renewal needed
- Annual physical requirement tracking
- Prevent expired leaders from creating trips

**Impact:** Important for safety and liability

**Complexity:** Medium - Document management and validation workflow

### 11. Real-time Trip Updates

**Status:** Not Implemented

**Requirements:**

- Leaders can post updates during trips
- Members receive notifications of changes (time, location, cancellation)
- Weather alerts for trip dates
- Real-time capacity updates

**Impact:** Improves communication and flexibility

**Complexity:** High - Requires real-time notification system (WebSockets/Push)

### 12. Member Photo Gallery

**Status:** Not Implemented

**Requirements:**

- Members can upload photos from trips
- Photo gallery per trip
- Social features (comments, likes)
- Privacy controls on photos

**Impact:** Enhances community engagement

**Complexity:** High - Requires image storage, CDN, moderation

### 13. Trip Calendar View

**Status:** Not Implemented

**Requirements:**

- Calendar interface showing all trips
- Filter by difficulty, location, dates
- Export to personal calendar (iCal)
- Recurring trip templates

**Impact:** Better user experience for trip browsing

**Complexity:** Medium - Calendar UI library integration

### 14. Advanced Search & Filtering

**Status:** Not Implemented

**Requirements:**

- Search trips by keywords, location, date range
- Filter by difficulty, cost, availability
- Saved search preferences
- Trip recommendations based on fitness level

**Impact:** Better discoverability for large trip catalogs

**Complexity:** Medium - Search indexing and UI

### 15. Mobile Responsiveness

**Status:** Partially Implemented

**Current:** Basic responsive CSS
**Needed:**

- Mobile-optimized layouts
- Touch-friendly controls
- Offline support
- Progressive Web App (PWA) features

**Impact:** Most users access on mobile devices

**Complexity:** Medium - Responsive design refinement

---

## 🔧 Technical Debt & Infrastructure

### 16. Real Backend API

**Status:** Not Implemented (Currently mock data)

**Requirements:**

- RESTful API or GraphQL backend
- Database (PostgreSQL/MongoDB)
- Server-side authentication and authorization
- API rate limiting
- Logging and monitoring

**Impact:** Required for production use

**Complexity:** Very High - Full backend development

### 17. Comprehensive Testing

**Status:** Minimal

**Requirements:**

- Unit tests for all services and components
- Integration tests for critical workflows
- E2E tests for user journeys
- Security testing (OWASP)
- Performance testing
- Accessibility testing (WCAG)

**Impact:** Code quality and reliability

**Complexity:** High - Comprehensive test suite development

### 18. DevOps & Deployment Pipeline

**Status:** Basic Docker only

**Requirements:**

- CI/CD pipeline (GitHub Actions, Jenkins)
- Automated testing in pipeline
- Staging environment
- Production deployment automation
- Monitoring and alerting (New Relic, Datadog)
- Log aggregation (ELK stack)
- Backup and disaster recovery

**Impact:** Production readiness and reliability

**Complexity:** High - Full DevOps infrastructure

### 19. Accessibility (a11y)

**Status:** Not Implemented

**Requirements:**

- WCAG 2.1 AA compliance
- Screen reader compatibility
- Keyboard navigation
- Color contrast compliance
- ARIA labels and roles
- Focus management

**Impact:** Legal requirement and inclusive design

**Complexity:** Medium - Accessibility audit and fixes

### 20. Internationalization (i18n)

**Status:** Not Implemented

**Requirements:**

- Multi-language support (English, Spanish, etc.)
- Date/time localization
- Currency localization for payments
- RTL language support

**Impact:** Expands user base

**Complexity:** Medium - Angular i18n implementation

---

## 📊 Priority Matrix

| Priority    | Feature                   | Complexity | Business Value |
| ----------- | ------------------------- | ---------- | -------------- |
| 🔴 Critical | Event Attendance Tracking | Medium     | High           |
| 🔴 Critical | Waiting List Management   | Medium     | High           |
| 🔴 Critical | Member Screening          | High       | High           |
| 🟡 High     | Payment Portal            | High       | High           |
| 🟡 High     | Real Backend API          | Very High  | Critical       |
| 🟡 High     | Security Enhancements     | Medium     | Critical       |
| 🟡 Medium   | Email Notifications       | Medium     | High           |
| 🟡 Medium   | First Aid Tracking        | Medium     | Medium         |
| 🟢 Low      | Photo Gallery             | High       | Low            |
| 🟢 Low      | Trip Calendar             | Medium     | Medium         |

---

## 🎯 Recommended Implementation Order

For a production deployment, implement in this order:

1. **Phase 1: Foundation**
   - Real Backend API with database
   - Security enhancements (authentication, authorization)
   - Comprehensive testing framework

2. **Phase 2: Core Business**
   - Event attendance tracking
   - Waiting list management
   - Member screening workflow

3. **Phase 3: Payments**
   - Payment gateway integration
   - Payment reports for leaders
   - Basic treasury features

4. **Phase 4: Communication**
   - Email notification system
   - Real-time updates

5. **Phase 5: Enhancements**
   - Member banning system
   - First aid certification tracking
   - Advanced search and filtering
   - Calendar view

6. **Phase 6: Polish**
   - Mobile optimization
   - Photo gallery
   - Internationalization
   - Accessibility improvements

---

## 💡 Notes for Penetration Testing

The current demo application focuses on security vulnerabilities rather than complete feature implementation. The intentional vulnerabilities make it suitable for:

- Authentication/authorization testing
- Data exposure testing
- Input validation testing
- Session management testing
- CORS and header security testing

For a production application, all security vulnerabilities must be addressed before any of the above features are added.
