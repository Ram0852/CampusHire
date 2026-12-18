# 🎓 CampusHire – Student Placement Preparation Platform

CampusHire is a full-stack web application designed to help students prepare for technical interviews and campus placements. It provides a centralized platform where students can explore coding and technical interview questions, track their preparation progress, bookmark important questions, and maintain personal notes.

The platform also provides an admin dashboard to manage the question bank efficiently.

## 🚀 Features

### 👨‍🎓 Student Features
- **Question Bank:** Browse technical interview questions across multiple topics.
- **Topic-wise Learning:** Explore questions related to DSA, JavaScript, React, Node.js, DBMS, Operating Systems, and OOP.
- **Search & Filters:** Filter questions by topic, difficulty, company, and solved status.
- **Progress Tracking:** Mark questions as solved and monitor preparation progress.
- **Bookmarks:** Save important questions for future reference.
- **Personal Notes:** Add notes to individual questions.
- **Dashboard:** View solved questions, difficulty-wise statistics, topic-wise progress, and recent activity.

### 🔐 Authentication & Authorization
- Student and Admin authentication.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes for authenticated users.
- Role-based access control for admin operations.
- Public access to the question bank without requiring login.

### 🛠️ Admin Features
- Create new interview questions.
- Update existing questions.
- Delete questions.
- Manage the question bank.

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Axios | API communication |

## 🏗️ Application Architecture

CampusHire follows a client-server architecture.

**Frontend (React)**
- Handles user interfaces and navigation.
- Uses Context API for authentication state management.
- Communicates with backend APIs using Axios.
- Implements protected routes and role-based navigation.

**Backend (Node.js + Express)**
- Provides RESTful APIs.
- Handles authentication and authorization through middleware.
- Manages question CRUD operations.
- Processes student-specific operations such as bookmarks, notes, and progress tracking.

**Database (MongoDB)**
- Stores user information.
- Stores technical interview questions.
- Maintains student preparation data.

## 🔄 Application Workflow

1. Users can browse the question bank without logging in.
2. Students register or sign in to access personalized features.
3. Authenticated students can bookmark questions, add notes, and mark questions as solved.
4. The dashboard displays their preparation progress and statistics.
5. Admins can manage questions through authorized CRUD operations.

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd CampusHire
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The application will be available at the local URL provided by Vite.

**Note:** Update the directory names and environment variables according to your actual project configuration. Never commit your `.env` file or expose database credentials and JWT secrets.

## 🔒 Security Considerations

- Passwords are hashed before being stored.
- JWT tokens are used to authenticate protected requests.
- Middleware verifies authenticated users.
- Role-based authorization restricts admin-only operations.
- Backend validation protects sensitive operations.

## 🎯 Future Enhancements

- AI-powered interview question generation.
- Personalized preparation recommendations.
- Company-specific interview preparation paths.
- Mock interview functionality.
- Advanced analytics for student performance.

## 👨‍💻 Author

**Sriram**

B.Tech – Computer Science and Engineering

Interested in Full Stack Development and building practical web applications.

---

⭐ If you find this project useful, consider giving it a star!