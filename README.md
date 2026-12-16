# Job Application Tracker

A full-stack web app for organizing a job search. Create an account, record job applications, update their status, and review a dashboard with application totals. The project keeps each application associated with the signed-in user.

## Live demo

- **Frontend:** No public frontend URL is configured in this repository.
- **Backend API:** [Render API](https://job-application-tracker-xg2r.onrender.com/)

The API root responds with a backend welcome message. Use the frontend to interact with the application.

## Screenshots and architecture

The repository includes an architecture diagram:

![Job Application Tracker architecture](architecture/architecture%20_%20%20application%20tracker.png)

## Features

- Create an account and sign in with email and password.
- Passwords are hashed with bcrypt; authenticated API requests use a JSON Web Token.
- Add, view, edit, and delete job applications.
- Save company, job title, location, job type, status, application date, job link, and notes.
- View total applications and counts by status: Applied, Interview, Rejected, and Selected.
- Filter the application list by status from the dashboard.
- Keep application access scoped to the authenticated user.

## Tech stack

- **Frontend:** React 19, Vite 8, JavaScript, CSS
- **Backend:** Node.js, Express 5
- **Database:** PostgreSQL (`pg`)
- **Authentication:** bcrypt and JSON Web Tokens
- **Hosting:** Backend API is configured at Render; frontend hosting is not specified in the repository

## Prerequisites

- Node.js and npm
- A PostgreSQL database

## Installation and setup

Clone the repository and install dependencies in both app folders:

```bash
git clone https://github.com/snehahadole/job-application-tracker.git
cd job-application-tracker
cd server
npm install
cd ../client
npm install
```

Create `server/.env` with the following variable names and your own values:

```dotenv
PORT=5000
DB_USER=
DB_HOST=
DB_NAME=
DB_PASSWORD=
DB_PORT=5432
JWT_SECRET=
```

Keep `.env` private. Do not commit database credentials or a real JWT secret. The server loads environment variables from `server/.env` when started from the `server` directory.

### Database schema

Create the tables expected by the API in your PostgreSQL database before using signup or application endpoints. The application code expects these columns:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  location TEXT,
  job_type TEXT,
  status TEXT DEFAULT 'Applied',
  application_date DATE,
  job_link TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

These definitions follow the columns used in the SQL queries. Adjust types or constraints to suit your database policy.

## Run locally

Start the backend in one terminal:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Vite prints the local frontend URL when it starts. The frontend currently sends API requests to the deployed Render backend URL directly. To use a local backend, update the API URL in `client/src/App.jsx`, `client/src/Dashboard.jsx`, and `client/src/Applications.jsx` to `http://localhost:5000` (or configure an API base URL in the frontend).

## Usage

1. Open the frontend and create an account.
2. Sign in with that account.
3. Check the dashboard totals or open the applications list.
4. Add an application, fill in its details, and save it.
5. Edit or delete an application, or select a status total on the dashboard to filter the list.
6. Log out when finished.

There are no demo credentials or seeded test accounts in the repository. Create your own account against a configured database.

## API routes

Authentication routes do not require a token:

- `POST /api/auth/signup`
- `POST /api/auth/login`

The remaining routes require `Authorization: Bearer <token>`:

- `GET /api/user/profile`
- `GET /api/dashboard/stats`
- `GET /api/applications`
- `POST /api/applications`
- `GET /api/applications/:id`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

## Project structure

```text
.
├── architecture/       # Architecture diagram
├── client/             # React and Vite frontend
│   ├── public/          # Static assets, including the logo
│   └── src/             # Login, dashboard, application views, and styles
└── server/              # Express API
    ├── config/           # PostgreSQL connection
    ├── controllers/      # Request handlers
    ├── middleware/       # JWT authentication
    ├── models/           # Database queries
    └── routes/           # API route definitions
```

## Tests and quality checks

No automated test script is currently defined. The frontend provides these checks:

```bash
cd client
npm run lint
npm run build
```

The server package does not currently define a test or lint script.

## Future improvements

- Configure the frontend API base URL through an environment variable instead of hard-coding the Render URL.
- Add database migration/schema setup files and automated tests.
- Add filtering, search, pagination, and a clearer empty/loading/error state.
- Add a public frontend deployment link and screenshots of the running app.

## Author

**Sneha Hadole**

- [GitHub](https://github.com/snehahadole)
- [LinkedIn](https://in.linkedin.com/in/sneha-hadole-553393284)

