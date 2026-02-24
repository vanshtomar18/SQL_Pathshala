# CipherSQLStudio

A browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent AI hints.

![CipherSQLStudio](https://img.shields.io/badge/CipherSQL-Studio-6366f1?style=for-the-badge)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite) |
| Styling | Vanilla SCSS (BEM, Mobile-First) |
| Code Editor | Monaco Editor |
| Backend | Node.js / Express.js |
| Sandbox DB | PostgreSQL |
| Persistence | MongoDB (Local) |
| LLM | Groq API (Llama 3.3 70B) |

## Features

- **Assignment Listing** — Browse SQL challenges by difficulty (Easy/Medium/Hard)
- **SQL Code Editor** — Monaco Editor with syntax highlighting, Ctrl+Enter execution
- **Real-time Execution** — Run SELECT queries against a live PostgreSQL database
- **Sample Data Viewer** — View table schemas and sample data for each assignment
- **AI Hints** — Get guidance from Groq LLM without revealing the solution
- **Query Safety** — Read-only transactions, DDL blocking, input validation
- **Responsive Design** — Mobile-first (320px → 1281px) with BEM naming
- **Query History** — Attempts saved to MongoDB

## Data-Flow Diagram

```
User clicks "Execute Query"
        │
        ▼
[React Frontend] — POST /api/query/execute { query, assignmentId }
        │
        ▼
[Express Backend] — Validates query (blocks DDL keywords)
        │
        ▼
[PostgreSQL] — BEGIN TRANSACTION READ ONLY → Execute query → COMMIT
        │
        ├──▶ [MongoDB] — Save attempt (query, success/failure)
        │
        ▼
[Express Backend] — Returns { rows, columns, rowCount, executionTime }
        │
        ▼
[React Frontend] — Updates ResultsPanel state → Renders results table
```

## Project Structure

```
Cipher/
├── server/                   # Backend
│   ├── config/db.js          # PostgreSQL + MongoDB connections
│   ├── models/               # Mongoose models
│   ├── routes/               # API routes
│   │   ├── assignments.js    # GET assignments
│   │   ├── query.js          # POST execute query
│   │   ├── hints.js          # POST get AI hint
│   │   └── attempts.js       # GET query history
│   ├── seeds/                # Database seed files
│   ├── server.js             # Express entry point
│   └── .env.example
├── client/                   # Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Header/
│   │   │   ├── QuestionPanel/
│   │   │   ├── SampleDataViewer/
│   │   │   ├── SQLEditor/
│   │   │   ├── ResultsPanel/
│   │   │   └── HintPanel/
│   │   ├── pages/            # Page components
│   │   │   ├── Home/
│   │   │   ├── Assignments/
│   │   │   └── Attempt/
│   │   ├── services/api.js   # Axios API client
│   │   └── styles/           # SCSS architecture
│   │       ├── _variables.scss
│   │       ├── _mixins.scss
│   │       ├── _reset.scss
│   │       ├── _base.scss
│   │       └── global.scss
│   └── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (running locally)
- MongoDB (running locally)
- Groq API key ([Get one free](https://console.groq.com))

### 1. Clone & Install

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Environment Variables

```bash
# server/.env
PORT=5000
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=your_password
PG_DATABASE=cipher_sql_studio
MONGO_URI=mongodb://localhost:27017/cipher_sql_studio
GROQ_API_KEY=your_groq_api_key

# client/.env
VITE_API_URL=http://localhost:5000/api
```

### 3. Create PostgreSQL Database

```sql
CREATE DATABASE cipher_sql_studio;
```

### 4. Seed the Database

```bash
cd server
npm run seed
```

### 5. Run the App

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

Visit **http://localhost:5173** in your browser.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (default: 5000) | No |
| `PG_HOST` | PostgreSQL host | Yes |
| `PG_PORT` | PostgreSQL port | No |
| `PG_USER` | PostgreSQL user | Yes |
| `PG_PASSWORD` | PostgreSQL password | Yes |
| `PG_DATABASE` | PostgreSQL database name | Yes |
| `MONGO_URI` | MongoDB connection string | Yes |
| `GROQ_API_KEY` | Groq API key for hints | Yes |
| `VITE_API_URL` | Backend API URL (client) | No |

## Technology Choices

- **React + Vite** — Fast HMR, modern tooling, efficient bundling
- **Vanilla SCSS** — Demonstrates CSS fundamentals (variables, mixins, nesting, BEM)
- **Monaco Editor** — Same editor as VS Code, excellent SQL support
- **PostgreSQL** — Industry-standard SQL database for realistic practice
- **MongoDB** — Flexible document store for user attempts/metadata
- **Groq + Llama 3.3** — Fast inference, free tier, excellent for hint generation
- **Express.js** — Lightweight, unopinionated, widely adopted
