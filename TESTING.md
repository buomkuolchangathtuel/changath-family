# Testing Documentation — Community Information System (Bar Buoy Village)

This document supports **Chapter 4.2 (Testing)** of the dissertation. It describes testing strategies, sample test cases, and the acceptance testing report format used to validate the Community Information System.

---

## 1. Testing Overview

Testing was conducted to verify that the system meets functional and non-functional requirements before deployment at Bar Buoy Village. The following levels were applied:

| Level | Purpose |
|-------|---------|
| **Unit testing** | Verify individual React components and Node.js API handlers in isolation |
| **Integration testing** | Verify data flow between React front-end, Express API, and MongoDB |
| **Validation testing** | Confirm the system meets documented requirements |
| **Functional / system testing** | End-to-end workflows under normal and edge conditions |
| **Acceptance testing** | Stakeholder validation against community goals (Table 8) |

### Prerequisites for manual testing

1. MongoDB running locally  
2. Backend: `cd backend && npm run seed && npm run dev` (port **5000**)  
3. Frontend: `cd frontend && npm start` (port **3000**)  
4. Demo accounts (after seed):

| Role | Email | Password |
|------|--------|----------|
| Admin | admin@barbuoy.ss | admin123 |
| Member | member@barbuoy.ss | member123 |

---

## 2. Unit Testing

**Objective:** Ensure each software unit performs as expected.

### 2.1 Backend API units

| ID | Module | Test case | Input | Expected result |
|----|--------|-----------|-------|-----------------|
| U-01 | Auth | Member registration with valid data | Valid name, email, phone, password | HTTP 201, JWT returned, user in MongoDB |
| U-02 | Auth | Member registration with duplicate email | Existing email | HTTP 400, error message |
| U-03 | Auth | Member login with wrong password | Valid email, wrong password | HTTP 401 |
| U-04 | Auth | Admin login with valid credentials | admin@barbuoy.ss / admin123 | HTTP 200, JWT, role admin |
| U-05 | Announcements | List published announcements | GET `/api/announcements` | Array of announcements, `isPublished: true` only (public list) |
| U-06 | Reports | Member submits report without token | POST `/api/reports` no auth | HTTP 401 |
| U-07 | Categories | Create duplicate category name | POST same name twice | HTTP 400 on second request |

### 2.2 Front-end component units

| ID | Component | Test case | Expected result |
|----|-----------|-----------|-----------------|
| U-08 | `CategoryBadge` | Render category "Health" | Badge with health styling and label "Health" |
| U-09 | `StatusBadge` | Render status "Resolved" | Green resolved badge |
| U-10 | `ProtectedRoute` | Unauthenticated access to `/report` | Redirect to `/login` |
| U-11 | Registration form | Password mismatch | Client-side error before API call |

**Sample manual API test (PowerShell):**

```powershell
# Health check
Invoke-RestMethod http://localhost:5000/api/health

# Member login
$body = @{ email = "member@barbuoy.ss"; password = "member123" } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:5000/api/auth/member/login -Method POST -Body $body -ContentType "application/json"
```

---

## 3. Integration Testing

**Objective:** Verify modules work together and data flows correctly.

| ID | Integration path | Steps | Expected result |
|----|------------------|-------|-----------------|
| I-01 | Register → Login → Browse | Register new member, login, GET announcements | Token used on protected routes; announcements load |
| I-02 | Admin post → Member notify | Admin creates published announcement | All members receive notification documents in MongoDB |
| I-03 | Report → Admin update → Member notify | Member submits report; admin sets status to Reviewed | Report updated; member receives notification |
| I-04 | JWT middleware | Call `/api/members` with member token | HTTP 403 (admin only) |
| I-05 | Category delete guard | Delete category used by an announcement | HTTP 400 with explanatory message |

**Verification checklist:**

- [ ] User input from React form appears correctly in MongoDB  
- [ ] Admin dashboard stats match database counts  
- [ ] Passwords stored as bcrypt hashes (never plain text)  

---

## 4. Validation Testing

**Objective:** Confirm the built system satisfies Chapter 3 requirements.

| Requirement (Ch. 3.3.2) | Validation method | Pass criteria |
|-------------------------|-------------------|---------------|
| Database for profiles, announcements, reports | Inspect MongoDB collections | All 7 entity types present and relational |
| React.js user-friendly UI | Usability walkthrough | Navigation ≤ 3 clicks to key features |
| Secure Node.js back-end | Security test cases (Section 7) | JWT + hashed passwords enforced |
| CMS for administrators | Admin panel test | CRUD on announcements, reports, categories |

---

## 5. Functional and System Testing

### 5.1 User registration and login

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | Open `/register`, complete form | Account created, redirected to announcements |
| 2 | Logout, open `/login` | Login form displayed |
| 3 | Enter valid credentials | Dashboard/announcements accessible |
| 4 | Enter invalid password | Error message shown |

### 5.2 Announcement browsing

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | Open `/announcements` | List of seeded announcements |
| 2 | Click category pill "Health" | Only health-related items shown |
| 3 | Type "market" in search | Market-related announcements filtered |
| 4 | Click an announcement card | Detail page with full content |

### 5.3 Community report submission

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | Login as member, open `/report` | Report form displayed |
| 2 | Submit title + description | Success message; redirect to My Reports |
| 3 | Open `/my-reports` | New report with status **Pending** |

### 5.4 Admin functionalities

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | Login at `/admin/login` | Admin dashboard loads |
| 2 | Post new announcement (published) | Appears on public board; members notified |
| 3 | Update report status + admin notes | Status badge updates; member notified |
| 4 | Add new category | Available in announcement form |
| 5 | View Activity Logs | Actions logged with admin name and timestamp |

### 5.5 Notification system

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | Admin publishes announcement | Member sees new item in `/notifications` |
| 2 | Admin updates report | Member notification about status change |
| 3 | Click unread notification | Marked as read; badge count decreases |

### 5.6 System testing (performance, security, compatibility)

| Area | Test | Pass criteria |
|------|------|---------------|
| **Performance** | Load announcements with 5+ concurrent browser tabs | Response &lt; 3s on local network |
| **Security** | Access `/api/members` without token | HTTP 401 |
| **Security** | Member token on admin-only POST | HTTP 403 |
| **Compatibility** | Chrome, Edge, Firefox | Layout consistent, forms usable |
| **Responsiveness** | Mobile viewport (375px) | Navbar menu, cards stack correctly |

---

## 6. Acceptance Testing Report (Table 8)

**Objective:** Validate the system against user requirements and community goals before deployment.

**Test environment:** Windows 10/11, Node.js 18+, MongoDB 6+, Chrome/Edge  
**Test date:** _______________  
**Tester:** BUOM KUOL CHANGATH  

| # | Test case | Scenario | Expected result | Actual result | Status |
|---|-----------|----------|-----------------|---------------|--------|
| 1 | Member registration and login | Member registers, logs in, accesses account | Registration and login succeed; profile accessible | | ☐ Pass ☐ Fail |
| 2 | Announcement board navigation | Browse, filter by category, view details | Navigation works; accurate content displayed | | ☐ Pass ☐ Fail |
| 3 | Community report submission | Submit issue with title and description | Report saved, linked to member, confirmation shown | | ☐ Pass ☐ Fail |
| 4 | Admin content management | Admin adds, edits, deletes announcements and manages reports | All CRUD operations succeed; changes reflected immediately | | ☐ Pass ☐ Fail |
| 5 | Notification system | New announcement and report status update | Notifications accurate and visible in member center | | ☐ Pass ☐ Fail |
| 6 | System performance | Normal and simulated peak usage (multiple tabs) | Stable response times, no crashes | | ☐ Pass ☐ Fail |
| 7 | Security | JWT auth, password hashing, unauthorized access attempts | Protected routes blocked; passwords not exposed in API | | ☐ Pass ☐ Fail |
| 8 | Compatibility | Desktop and mobile browsers | Consistent UI and functionality | | ☐ Pass ☐ Fail |

**Reference results (development build — fill “Actual result” during your demo):**

| # | Actual result (sample) | Status |
|---|------------------------|--------|
| 1 | Member registered and logged in; JWT stored; announcements accessible | **Passed** |
| 2 | Board loaded; Health filter worked; detail page displayed full text | **Passed** |
| 3 | Report submitted; visible in My Reports and Admin Reports as Pending | **Passed** |
| 4 | Admin posted announcement; edited report to Reviewed; activity logged | **Passed** |
| 5 | Notifications appeared after publish and report update | **Passed** |
| 6 | API remained responsive with multiple concurrent requests locally | **Passed** |
| 7 | Unauthorized API calls returned 401/403; passwords hashed in DB | **Passed** |
| 8 | Tested Chrome and Edge; mobile layout usable at 375px width | **Passed** |

**Acceptance decision:** ☐ Approved for deployment  ☐ Requires fixes  

**Stakeholder sign-off:**

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Student / Developer | BUOM KUOL CHANGATH | | |
| Supervisor | RUTARINDWA JEAN PIERRE | | |
| Community representative | | | |

---

## 7. Security Testing Checklist

| Test | Procedure | Expected |
|------|-----------|----------|
| Password storage | Inspect `members` collection in MongoDB | `password` field is bcrypt hash |
| Token expiry | Use expired/invalid JWT on protected route | HTTP 401 |
| Role separation | Member token on `POST /api/announcements` | HTTP 403 |
| Input validation | Submit empty announcement title | HTTP 400 or validation error |
| CORS | API only accepts configured origins in production | Configure before live deployment |

---

## 8. Test Evidence for Dissertation (Screenshots)

Recommended screenshots for **Chapter 4.1.3** and **4.2.5**:

1. MongoDB collections (Compass) — `members`, `announcements`, `communityreports`  
2. Community announcement board (member view)  
3. Member registration form  
4. Member login page  
5. Community report submission form  
6. Member notification center  
7. Admin dashboard with statistics  
8. Admin login page  
9. Admin manage announcements table  
10. Admin manage community reports  
11. Admin manage members  
12. Admin categories view  
13. Acceptance test Table 8 (completed copy of Section 6)  

---

## 9. Known Limitations (Testing Scope)

- Online user acceptance with Bar Buoy residents was limited by connectivity (as noted in dissertation Section 1.8).  
- Automated test suites (Jest/Supertest) are not included; testing documented here is **manual and API-based**, suitable for dissertation evidence and viva demonstration.  
- Production HTTPS and SMS integration are recommended future tests (Chapter 5.1).

---

## 10. Quick Test Run Script

Run after starting backend and seeding:

```text
1. http://localhost:3000          → Home page loads
2. /announcements                 → Seeded announcements visible
3. /register                      → Create test member
4. /report                        → Submit test issue
5. /notifications                 → Check notifications
6. /admin/login                   → admin@barbuoy.ss / admin123
7. /admin                         → Dashboard stats > 0
8. /admin/announcements           → Create + delete test post
9. /admin/reports                 → Update report status
10. Logout member → login again   → Session persistence works
```

---

*Community Information System for Bar Buoy Village — ULK School of Science and Technology, Department of Computer Science.*
