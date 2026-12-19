# CampusHire – Technical Interview Preparation Platform

CampusHire is a full-stack web application designed to help students prepare for technical interviews by providing a centralized platform to explore coding questions, organize learning resources, bookmark important questions, maintain personal notes and track preparation progress.

The application is built using the **MERN stack (MongoDB, Express.js, React.js and Node.js)** with JWT-based authentication and role-based access control.

---

## 1. Key Features

### Student Features
- Browse technical interview questions without authentication.
- Explore questions across different technical topics.
- Filter questions by topic and difficulty.
- View detailed question descriptions and external resources.
- Mark questions as solved.
- Bookmark questions for future reference.
- Add personal notes to questions.
- Track individual preparation progress.

### Admin Features
- Admin authentication and authorization.
- Create new interview questions.
- Update existing questions.
- Delete questions.
- Manage the technical question bank.

### Dashboard
- View total available questions.
- Track solved questions.
- View Easy, Medium and Hard question distribution.
- Monitor topic-wise preparation progress.
- Review recent activity.

### Authentication and Authorization
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control for students and administrators.
- Protected frontend routes.
- Backend middleware for authentication and authorization.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Axios | HTTP requests |

---

## 3. Application Architecture

CampusHire follows a client-server architecture.

```text
                 React Frontend
                       |
                       |
                 Axios Requests
                       |
                       |
                Express Backend
                       |
             ---------------------
             |         |         |
           Routes  Middleware Controllers
                       |
                       |
                   Mongoose
                       |
                       |
                  MongoDB Atlas
```

### Frontend
- React components for reusable UI elements.
- Context API for managing authentication and application state.
- Protected routes for restricted pages.
- Axios for communicating with backend APIs.
- Separate pages for questions, dashboards, bookmarks and administration.

### Backend
- Express routes for handling API requests.
- Controllers for application business logic.
- Mongoose models for database operations.
- Authentication middleware for JWT verification.
- Authorization checks for role-based access.
- Centralized error-handling practices.

---

## 4. Database Design

The application uses MongoDB with Mongoose models.

The main data entities include:

- **User:** Stores user information, authentication details and roles.
- **Question:** Stores question descriptions, topics, difficulty levels, company information and related resources.
- **Bookmark:** Maintains questions bookmarked by individual students.
- **Progress:** Tracks student question-solving activity.
- **Notes:** Stores personal notes associated with questions and users.

The exact relationships and fields are defined in the respective Mongoose models.

---

## 5. Application Workflows

### Student Workflow

1. Access the question bank.
2. Browse or filter questions.
3. Open a question to view its details.
4. Authenticate to access personalized features.
5. Bookmark questions or add notes.
6. Mark questions as solved.
7. Monitor preparation progress through the dashboard.

### Admin Workflow

1. Authenticate using administrator credentials.
2. Access the administration dashboard.
3. Create, update or delete questions.
4. Manage the question bank.

---

## 6. Project Structure

```text
CampusHire/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── ...
│
├── README.md
└── .gitignore
```

*Note: Refer to the actual source directories for the complete project structure.*

---

## 7. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB instance
- Git

### Clone the Repository

```bash
git clone https://github.com/Ram0852/CampusHire.git

cd CampusHire
```

### Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file using the environment variables required by the backend.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Use the actual variable names referenced in the server source code.

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend development server will display its local URL in the terminal.

---

## 8. Testing and Error Handling

The application should be verified across its major workflows, including:

- User registration and login.
- JWT authentication.
- Student and administrator authorization.
- Question creation, retrieval, updating and deletion.
- Question filtering.
- Bookmark operations.
- Personal notes.
- Student progress tracking.
- Invalid requests and unauthorized access.
- Database operation failures.

Testing results and known limitations should be documented separately based on actual verification.

---

## 9. AI-Assisted Development – Code0

Code0, the VS Code AI development extension provided by Frigga Cloud, is used as an AI-assisted development tool during the assessment preparation and project review process.

The intended areas of assistance include:

1. **Application Understanding:** Analyzing the existing MERN architecture, identifying application components and understanding data flow.
2. **Backend Development:** Reviewing Express APIs, controller logic, MongoDB operations and request validation.
3. **Authentication Review:** Examining JWT authentication, middleware and role-based authorization.
4. **Frontend Development:** Reviewing React components, hooks, state management and API integration.
5. **Debugging and Testing:** Identifying potential edge cases, investigating errors and suggesting testing scenarios.

AI-generated suggestions are reviewed against the existing implementation. Relevant changes are independently checked to ensure that the application behaves as expected.

Detailed prompts, actual changes and verification outcomes are maintained in the accompanying AI development report.

---

## 10. Screenshots and Demonstration

Screenshots of the application can be found in the `screenshots/` directory.

The demonstration should cover:

- Student dashboard.
- Question listing and filtering.
- Question details.
- Bookmark functionality.
- Progress tracking.
- Admin question management.

---

## 11. Future Enhancements

- Advanced question recommendations.
- More detailed preparation analytics.
- Improved search and filtering.
- Additional interview preparation resources.
- Automated testing coverage.
- Enhanced dashboard visualizations.

---

## 12. Author

**Sriram Kuntumalla**

Full Stack Developer

B.Tech – Computer Science and Engineering

GitHub: https://github.com/Ram0852

---

## 13. Project Repository

GitHub Repository:

https://github.com/Ram0852/CampusHire

**CampusHire – Helping students organize and track their technical interview preparation.**