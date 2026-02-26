# PG29_JulianR_JavaScriptWebFrameworks_A2

Made by PG29 Julian R  
Last Updated 2/23/2026

---

## Overview

A full-stack web application built with Vue 3 on the frontend and Node/Express on the backend.  
The app features a leaderboard powered by MySQL, user identification and contact form storage powered by MongoDB, and global state management using Pinia.

---

## Tech Stack

- **Frontend:** Vue 3, Vue Router, Pinia, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Databases:** MySQL (leaderboard), MongoDB (users + contact messages)

---

## Project Structure
```
/frontend
  /src
    /components   → Reusable widgets (LoginWidget, LeaderboardSummaryWidget, etc.)
    /stores       → Pinia stores (userStore, leaderboardStore)
    /views        → Page-level components (LandingPage, ContactPage)
    /router       → Vue Router configuration
/backend
  /contact_modules  → MongoDB Contact model
  /users_db_modules → MongoDB User model and routes
  server.ts         → Express server and all API endpoints
```

---

## Prerequisites

Make sure you have the following installed before running the project:

- [Node.js v20.19.0 or v22+](https://nodejs.org)
- [MySQL](https://dev.mysql.com/downloads/installer/)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com)

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Enb4rr/PG29_JulianR_JavaScriptWebFrameworks_A2
cd PG29_JulianR_JavaScriptWebFrameworks_A2
```

### 2. Set up the MySQL database

1. Open **MySQL Workbench** and connect to your local server by clicking on your connection under "MySQL Connections"
2. In the top menu go to **File → Open SQL Script**
3. Navigate to the `backend/` folder of the project and select `leaderboard_db_set_up.sql`
4. Click the **lightning bolt icon** in the toolbar to run the script
5. Check the **Output panel** at the bottom — green checkmarks mean everything ran successfully
6. In the left sidebar, right click **Schemas** and select **Refresh All** — you should see `leaderboard_db` appear

This will create the `leaderboard_db` database and populate it with test data automatically.

### 3. Create the backend .env file

Go into the `backend/` folder and create a new file called `.env`.  
Add the following content, replacing the values with your own MySQL credentials:
```
PORT=3000
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=spencer
MYSQL_DB=leaderboard_db
MONGODB_URI=mongodb+srv://spencer:spencer@pg29julianrjsframeworks.dg635vf.mongodb.net/?appName=PG29JulianRJSFrameworksA2
```

### 4. Install dependencies

Open two separate terminals — one for the frontend, one for the backend.

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 5. User in MongoDB

There is an user ready for testing, this user was created using [Postman](https://www.postman.com) to send the following request:

- **Method:** POST  
- **URL:** `http://localhost:3000/api/users`  
- **Body (JSON):**
```json
{
  "userId": "user001",
  "username": "Spencer",
  "email": "spencer@test.com",
  "password": "spencer"
}
```

This created the test user used for login testing.

### 6. Run the project

**Start the backend** (from the `backend/` folder):
```bash
npm run dev
```

**Start the frontend** (from the `frontend/` folder):
```bash
npm run dev
```

---

## API Endpoints

### Leaderboard (MySQL)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leaderboard` | Returns all leaderboard entries sorted by score |
| POST | `/api/leaderboard` | Adds a new score or updates if player already exists |

### Users (MongoDB)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/login?email=` | Looks up a user by email and returns their info |
| POST | `/api/users` | Creates a new user |
| GET | `/api/users` | Returns all users |

### Contact (MongoDB)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Saves a contact form submission |

---

## Pinia State Management

The app uses two Pinia stores located in `frontend/src/stores/`:

**`userStore.ts`**  
Holds the currently logged-in user's info (username, email, userId).  
Used by: `LoginWidget`, `SubmitScoreWidget`, `ContactWidget`, and `App.vue` (navbar).  
When the user logs in, all of these components update automatically.

**`leaderboardStore.ts`**  
Holds the leaderboard entries fetched from MySQL.  
Used by: `LeaderboardSummaryWidget` and `SubmitScoreWidget`.  
When a new score is submitted, the store re-fetches and the table refreshes automatically.

---

## Testing the App

### Login / Logout
1. Go to the **Home** page
2. In the Login widget, enter `spencer@test.com` and click **Login**
3. The navbar should update to show the username
4. The Submit Score widget should now show the input form
5. Click **Logout** to return to guest state

### Leaderboard
1. Make sure you are logged in
2. Enter a number in the Submit Score widget and click **Submit**
3. The leaderboard table should refresh automatically with the new score

### Contact Form
1. Go to the **Contact** page
2. Fill in first name, email, and message (required fields marked with *)
3. Click **Submit**
4. A success message should appear

---

## Repository

[GitHub Repo](https://github.com/Enb4rr/PG29_JulianR_JavaScriptWebFrameworks_A2)
