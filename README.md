# CampusHire – Technical Interview Preparation Platform

CampusHire is a full-stack web application designed to help students prepare for technical interviews through a centralized platform to explore coding questions, organize learning resources, bookmark important questions, and track preparation progress.

The application is built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)** with JWT-based authentication and role-based access control.

## 1. Key Features

### Student Features
- Browse technical interview questions without authentication.
- Explore questions across technical topics.
- Search questions by title or description and by company.
- Filter questions by difficulty.
- Sort and navigate through paginated question lists.
- View detailed question descriptions and external resources.
- Mark questions as solved.
- Bookmark questions for future reference.
- Track individual preparation progress.

### Admin Features
- Admin authentication and authorization.
- Create, update, and delete interview questions.
- Manage the technical question bank.

### Student Dashboard
- View total available questions.
- Track solved questions and bookmarks.
- View Easy, Medium, and Hard question distribution.
- Monitor topic-wise preparation progress.
- View overall preparation progress.

### Authentication and Authorization
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control for students and administrators.
- Protected frontend routes.
- Backend middleware for authentication and authorization.

> Include personal notes or other features in this list only if they are implemented in the submitted version.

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
| Git and GitHub | Version control |
| Code0 | AI-assisted development |

## 3. Application Architecture

CampusHire follows a client-server architecture.

```text
                 React Frontend
                       |
                 Axios Requests
                       |
                Express Backend
                       |
             ---------------------
             |         |         |
           Routes  Middleware Controllers
                       |
                    Mongoose
                       |
                  MongoDB Atlas
```

### Frontend
- React components for reusable UI elements.
- Context API for managing authentication and application state.
- Protected routes for restricted pages.
- Axios for communicating with backend APIs.
- Separate pages for questions, dashboards, bookmarks, and administration.

### Backend
- Express routes for handling API requests.
- Controllers for application business logic.
- Mongoose models for database operations.
- Authentication middleware for JWT verification.
- Authorization checks for role-based access.
- Error handling for API operations.

## 4. Database Design

The application uses MongoDB with Mongoose models.

The main data entities include:
- **User:** User information, authentication details, and roles.
- **Question:** Question descriptions, topics, difficulty levels, company information, and related resources.
- **Bookmark:** Questions bookmarked by individual students.
- **Progress:** Student question-solving activity.

The exact fields and relationships are defined in the Mongoose models.

## 5. Application Workflows

### Student Workflow
1. Access the question bank.
2. Browse or filter questions.
3. Open a question to view its details.
4. Authenticate to access personalized features.
5. Bookmark questions.
6. Mark questions as solved.
7. Monitor preparation progress through the dashboard.

### Admin Workflow
1. Authenticate using administrator credentials.
2. Access administrative functionality.
3. Create, update, or delete questions.
4. Manage the technical question bank.

## 6. Project Structure

```text
CampusHire/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── ...
├── screenshots/
├── README.md
└── .gitignore
```

Refer to the actual source directories for the complete project structure.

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

```bash
cd server
npm install
```

Create a `.env` file using the environment variable names expected by the backend.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Use the actual variable names referenced in the server source code. Never commit real credentials.

Start the backend using the script defined in `server/package.json`, for example:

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

Open the local URL displayed by Vite.

## 8. Testing and Error Handling

The following checks should be performed against the submitted build. Record any failures or limitations honestly.

- [ ] User registration and login.
- [ ] Invalid login credentials.
- [ ] JWT authentication.
- [ ] Student and administrator authorization.
- [ ] Public question browsing.
- [ ] Question search, filtering, sorting, and pagination.
- [ ] Bookmark operations.
- [ ] Progress tracking.
- [ ] Question creation, retrieval, updating, and deletion.
- [ ] Invalid requests and unauthorized access.
- [ ] Database operation failures.

## 9. AI-Assisted Development – Code0

Code0, the VS Code AI development extension specified in the Frigga Cloud Labs assessment, was used as an AI-assisted development aid while working on selected CampusHire backend and frontend tasks.

The workflow was to provide Code0 with the relevant implementation context and a focused development task, review the proposed approach or code, integrate appropriate changes into the project, and then inspect and verify the resulting behavior. Code0 suggestions were treated as assistance; responsibility for understanding and checking the implementation remained with the developer.

The following activities summarize the Code0-assisted work. The prompts below are representative summaries of the tasks, not verbatim conversation logs.

### Activity 1 – Progress Controller Implementation

**Development task:** Implement the backend controller responsible for maintaining a student's question-solving progress.

**Representative Code0 prompt:**

> Review the existing Question and User models and help implement a progress controller. The controller should identify the authenticated student, handle the requested question progress operation, validate the question, and return an appropriate response. Follow the existing project structure and error-handling conventions.

**Code0 assistance:**
- Helped reason through the controller flow and the relationship between the authenticated user and the question being updated.
- Suggested organizing request validation, database operations, and response handling in the controller.
- Helped identify cases such as a missing question or invalid request.

**Developer review and verification:**
- Reviewed the controller logic against the existing Mongoose models.
- Checked that the student identity comes from the authenticated request rather than trusting a user ID supplied by the client.
- Checked the behavior for valid and invalid question identifiers and missing questions.
- Verified that the progress response is consistent with the data expected by the frontend.

**Outcome:** Added the progress-controller functionality used by the student progress-tracking workflow.

### Activity 2 – Backend Progress Routes

**Development task:** Connect the progress controller to the Express application through backend routes.

**Representative Code0 prompt:**

> Help define the Express routes for student progress operations. Connect the routes to the relevant controller methods, apply the authentication middleware, and keep the route structure consistent with the existing API.

**Code0 assistance:**
- Suggested a clear route-to-controller mapping.
- Helped identify where authentication middleware should be applied.
- Helped review HTTP methods and endpoint organization.

**Developer review and verification:**
- Inspected the route definitions and controller imports.
- Checked that progress endpoints are protected by authentication middleware.
- Sent requests to the API and checked successful and unauthorized responses.
- Checked that the frontend calls the expected backend endpoint.

**Outcome:** Connected the progress controller to the backend API through protected Express routes.

### Activity 3 – Backend Authentication Middleware

**Development task:** Implement or review middleware that verifies JWTs before allowing access to protected backend endpoints.

**Representative Code0 prompt:**

> Review the existing JWT authentication flow and help implement middleware that reads the token from the request, verifies it using the configured secret, handles missing or invalid tokens, and attaches the authenticated user information to the request for downstream controllers.

**Code0 assistance:**
- Helped structure token extraction and verification.
- Suggested handling missing, malformed, or invalid tokens.
- Helped reason about passing authenticated user information to controllers.
- Helped identify the separation between authentication and role-based authorization.

**Developer review and verification:**
- Checked the middleware against the token-generation logic used during login.
- Tested requests with a valid token, no token, and an invalid token.
- Checked that protected routes do not continue when authentication fails.
- Reviewed how the authenticated user information is consumed by downstream controllers.

**Outcome:** Added or refined backend authentication middleware for protected API access.

### Activity 4 – Frontend Protected Routes

**Development task:** Restrict access to frontend pages based on the user's authentication state and role.

**Representative Code0 prompt:**

> Review the React authentication context and help implement a reusable ProtectedRoute component. It should prevent unauthenticated users from accessing protected pages and support restricting selected routes to the appropriate user role.

**Code0 assistance:**
- Helped structure a reusable route-guard component.
- Suggested using the application's authentication state to decide whether access should be allowed.
- Helped reason about redirect behavior and role-based restrictions.

**Developer review and verification:**
- Checked how the component reads authentication state from the existing context.
- Tested access to protected pages when logged out and logged in.
- Reviewed the role-checking behavior for restricted routes.
- Checked that public question browsing remains accessible where intended.

**Outcome:** Added frontend route protection to control access to authenticated and role-restricted pages.

### Code0 Development Workflow Summary

| Stage | Development process |
|---|---|
| Understand | Inspect the existing project structure, models, routes, and authentication flow. |
| Prompt | Give Code0 a focused task with the relevant implementation context. |
| Review | Examine the proposed logic and check whether it fits the existing architecture. |
| Integrate | Apply or adapt the relevant changes in the project. |
| Verify | Inspect the code and test the affected API endpoints or frontend workflows. |

These activities demonstrate AI-assisted work on the progress controller, backend routes, backend authentication middleware, and frontend protected routes. The final implementation was reviewed in the context of the existing CampusHire application.

## 10. Screenshots and Demonstration

The `screenshots/` directory contains the following application screenshots:

| Screenshot | Description |
|---|---|
| `landing-hero.webp` | CampusHire landing page |
| `landing-features.webp` | Platform feature overview |
| `login.webp` | Login page |
| `register.webp` | Registration page |
| `question-search-filters.webp` | Question search and filtering |
| `questions-list.webp` | Question listing |
| `dashboard.webp` | Student dashboard |
| `dashboard-progress-details.webp` | Progress breakdown |
| `bookmarks.webp` | Bookmarked questions |
| `landing-footer.webp` | Landing page footer |

### Demonstration Workflow
1. Landing page and platform overview.
2. Student registration and login.
3. Question browsing and filtering.
4. Bookmarking a question.
5. Marking a question as solved.
6. Dashboard progress tracking.
7. Administrative question management, if implemented.

## 11. Known Limitations

Document any incomplete functionality or issues discovered during testing.

Areas to check:
- Whether all question filters are supported by the backend.
- Whether administrative CRUD operations are fully functional.
- Whether all progress data persists correctly across sessions.
- Whether the application has a production deployment.
- Whether any planned features remain incomplete.

## 12. Future Enhancements

- Advanced question recommendations.
- More detailed preparation analytics.
- Additional company-specific interview questions.
- Improved search and filtering.
- Automated frontend and backend testing.
- Enhanced dashboard visualizations.

## 13. Author

**Sriram Kuntumalla**  
Full Stack Developer  
B.Tech – Computer Science and Engineering

GitHub: https://github.com/Ram0852

## 14. Project Repository

[CampusHire – GitHub Repository](https://github.com/Ram0852/CampusHire)

**CampusHire – Helping students organize and track their technical interview preparation.**