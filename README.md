
# SkillBridge – Student Skill & Learning Progress Management System

## 1. Project Overview

SkillBridge is a MERN stack web application designed to help students manage their learning goals and monitor their learning progress.

The application provides a centralized platform where students can register, log in, create learning goals, update progress, and manage their learning activities.

## 2. Problem Statement

Students often struggle to organize learning objectives and track their progress systematically.

SkillBridge addresses this problem by providing a simple and user-friendly platform for managing learning goals and monitoring completion status.

## 3. Features

- Student registration and login
- JWT-based authentication
- Protected dashboard and learning goals pages
- Create learning goals
- View saved learning goals
- Edit existing goals
- Delete learning goals
- Update learning progress
- Track goal status
- API error handling
- MongoDB data storage

## 4. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- React Router DOM
- HTML and CSS

### Backend
- Node.js
- Express.js
- JavaScript
- REST APIs

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JSON Web Token (JWT)

### Development Tools
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## 5. Application Architecture

The project follows a client-server architecture.

Frontend:
React components communicate with backend APIs using Axios.

Backend:
Express.js handles API requests and routes requests to controllers.

Database:
MongoDB stores user information and learning goal records.

Authentication:
JWT tokens are used to protect authenticated API routes.

### Project Structure

SkillBridge/
│
├── client/
│   └── src/
│       ├── components/
│       │   └── ProtectedRoute.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Goals.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── services/
│       │   └── api.js
│       └── App.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── goalController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Goal.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── goalRoutes.js
│   └── index.js
│
└── README.md

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone Repository

git clone https://github.com/Aniruddhapawar59/SkillBridge.git

cd SkillBridge

### Step 2: Configure Backend

cd server

npm install

Create a .env file using .env.example.

Configure:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

### Step 3: Start Backend

npm run dev

### Step 4: Configure Frontend

Open another terminal:

cd client

npm install

### Step 5: Start Frontend

npm run dev

Open the application:

http://localhost:5173

## 7. Application Workflow

1. Student registers using the registration page.
2. Student logs in using registered credentials.
3. The application displays the Student Dashboard.
4. Student opens Manage Learning Goals.
5. Student creates a learning goal.
6. Student updates the learning goal and progress.
7. The application displays the updated status.
8. Student can edit or delete learning goals.

## 8. Testing

The following workflows were manually exercised during development:

- Student registration and login
- Dashboard access
- Protected route access
- Creating learning goals
- Editing learning goals
- Updating learning progress
- Deleting learning goals

Further validation and testing details should be recorded before submission.

## 9. AI Development Experience – Code0

Code0 was used during development to understand the project structure and review application code.

Development activities, prompts, findings, independent verification and outcomes are documented in the AI Development Experience section.


### Code0 Activity 1: Project Understanding and Code Review

**Objective:**

To analyze the SkillBridge MERN application and identify bugs, authentication issues, API errors and React best-practice improvements.

**Tool Used:** Code0 VS Code Extension

**Files Reviewed:**
- Goals.jsx
- Authentication components
- API services
- Backend controllers
- Protected routes

**Code0 Assistance:**

Code0 analyzed the project structure and identified potential improvements involving error handling, form validation, loading states, component organization and authentication.

**Outcome:**

The review provided recommendations to improve application reliability, maintainability and user experience.

No automatic code modifications were made during this review.

---

### Code0 Activity 2: Authentication Security Review

**Objective:**

To examine authentication and authorization security in the SkillBridge application.

**Files Reviewed:**
- AuthContext.jsx
- api.js
- ProtectedRoute.jsx
- authController.js
- authMiddleware.js

**Code0 Assistance:**

Code0 reviewed JWT generation and verification, password hashing, token storage, login functionality, protected routes, token expiration and unauthorized responses.

**Key Recommendations:**
- Improve JWT token management.
- Review token expiration settings.
- Improve unauthorized response handling.
- Introduce login and registration rate limiting.
- Strengthen password validation.
- Consider protection against repeated login attempts.

**Independent Verification:**

The recommendations were compared against the actual implementation. The previously implemented Axios 401 interceptor was identified as an existing improvement.

**Outcome:**

The review helped identify authentication security improvements and provided guidance for strengthening the backend authentication system.

No automatic code modifications were made during this review.

### Code0 Activity 3: Rate-Limiting Implementation Review

**Objective:**

To review the rate-limiting implementation of the SkillBridge MERN application and verify the security of login and registration APIs.

**Files Analyzed:**

1. `server/middleware/rateLimitMiddleware.js`
2. `server/routes/authRoutes.js`
3. `server/index.js`

**Code0 Assistance:**

Code0 was used to analyze the rate-limiting middleware and examine the request limits, time windows, route integration, HTTP 429 responses and backend security configuration.

**Implementation Details:**

- Login API: Maximum 10 requests per 15 minutes.
- Registration API: Maximum 5 requests per 15 minutes.
- Express Rate Limit middleware was integrated into authentication routes.
- Excessive requests receive HTTP 429 (Too Many Requests).

**Independent Verification:**

The implementation was manually checked in VS Code. Code0's recommendations were compared with the official Express Rate Limit documentation.

The existing `standardHeaders: "draft-8"` configuration and JSON error-message format were confirmed as supported options.

**Outcome:**

The review helped verify the authentication rate-limiting implementation and identify additional production security recommendations, including restricting CORS origins and using Helmet security headers.

No automatic code modifications were made by Code0 during this review.


**Manual Testing Results:**

Login Rate Limiting:
- First request: HTTP 401 (Invalid credentials).
- Second request: HTTP 401 (Invalid credentials).
- Third request: HTTP 429 (Too Many Requests).
- Result: Passed.

Registration Rate Limiting:
- First five requests: HTTP 400 (Validation error).
- Sixth request: HTTP 429 (Too Many Requests).
- Result: Passed.

**Final Configuration:**
- Login: 10 requests per 15 minutes.
- Registration: 5 requests per 15 minutes.

The temporary testing configuration was restored after verification.


### Code0 Activity 4: Backend Validation Review

**Objective:**

To analyze the backend validation, authorization and error-handling mechanisms of the SkillBridge MERN application.

**Files Analyzed:**

1. `server/controllers/goalController.js`
2. `server/models/Goal.js`
3. `server/routes/goalRoutes.js`
4. `server/middleware/authMiddleware.js`

**Code0 Assistance:**

Code0 reviewed the backend learning-goal functionality and identified issues involving title validation, target-date validation, progress limits, MongoDB ObjectId handling and API response status codes.

**Independent Verification:**

The suggestions were compared against the actual backend source code. Existing authentication, goal ownership checks, progress limits and status validation were verified.

**Improvements Implemented:**

- Added goal title length validation.
- Added description validation.
- Added target-date validation.
- Improved progress validation.
- Added MongoDB ObjectId validation.
- Restricted editable fields to prevent unauthorized ownership changes.
- Improved API validation error responses.

**Outcome:**

The review helped improve backend data validation, authorization and error handling. The updated application was restarted successfully, and functional testing was planned to verify the changes.


**Backend Validation Testing Results:**

| Test Case | Expected HTTP Status | Result |
|---|---:|---|
| Create valid learning goal | 201 | Passed |
| Create goal with past date | 400 | Passed |
| Update progress to 150% | 400 | Passed |
| Update progress to 50% | 200 | Passed |
| Update progress to 100% | 200 | Passed |
| Edit learning goal | 200 | Passed |
| Delete learning goal | 200 | Passed |
| Invalid MongoDB ObjectId | 400 | Passed |
| Non-existent goal | 404 | Passed |

**Testing Outcome:**

The backend validation and goal management workflows were manually tested. Invalid input was rejected, valid operations worked, and missing resources returned appropriate HTTP responses.


### Code0 Activity 5: Manual Testing Plan and Test Case Generation

**Objective:**

To prepare a comprehensive manual testing plan for the SkillBridge MERN application.

**Tool Used:** Code0 VS Code Extension

**Code0 Assistance:**

Code0 analyzed the frontend and backend testing requirements and generated 52 test cases covering:

1. User registration and login.
2. JWT authentication and protected routes.
3. Login and registration rate limiting.
4. Creating, editing and deleting learning goals.
5. Progress validation between 0 and 100.
6. Target date validation.
7. Invalid MongoDB ObjectId handling.
8. Missing learning goal handling.
9. MongoDB connection failures.
10. API error handling.

**Independent Verification:**

The proposed test cases were compared against the actual SkillBridge implementation. Test conditions and expected API responses were reviewed and corrected where necessary.

**Outcome:**

A structured manual testing plan was prepared to verify the functionality, security, validation and reliability of SkillBridge.

The testing plan also identified additional edge cases involving unauthorized access, invalid inputs, concurrent updates and database failures.

## 10. Known Limitations

- The current frontend API configuration uses a local development URL.
- Production deployment and hosted demonstration need to be configured separately.
- Automated test coverage needs to be added if not already available.

## 11. Future Enhancements

- Learning analytics and visual progress reports
- Learning reminders and notifications
- Personalized learning recommendations
- Course and certification tracking
- Deployment to a cloud hosting platform

## 12. Developer

Name: Aniruddha Mahesh Pawar

University: Savitribai Phule Pune University (SPPU)

College: DYPIEMR

Programme: B.E. Artificial Intelligence and Data Science

Roll Number: BEBD23260



## Application Screenshots

### 1. Login Page
![SkillBridge Login](screenshots/login.png)

### 2. Student Dashboard
![Student Dashboard](screenshots/dashboard.png)

### 3. Learning Goals
![Learning Goals](screenshots/goals.png)

### 4. Add Learning Goal
![Add Goal](screenshots/add-goal.png)

### 5. Progress Tracking
![Progress Tracking](screenshots/progress.png)


