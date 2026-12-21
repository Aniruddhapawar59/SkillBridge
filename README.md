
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