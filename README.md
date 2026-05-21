# TaskFlow - Task Management Web Application

A full stack Task Management Web Application built using Node.js, Express.js, MySQL, HTML, CSS, and JavaScript.

## Features

- User Authentication
  - Register Account
  - Login System
  - Logout Functionality

- Task Management
  - Create Tasks
  - Update Tasks
  - Delete Tasks
  - Track Task Status

- Responsive Modern UI
- MySQL Database Integration
- Full CRUD Operations

---

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

---

## Project Structure

```bash
task-management-application/
│
├── public/
│   ├── index.html
│   ├── register.html
│   ├── dashboard.html
│   ├── style.css
│   └── script.js
│
├── server/
│   ├── db.js
│   ├── server.js
│   └── routes/
│       ├── auth.js
│       └── tasks.js
│
├── package.json
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/ai-abhay-tech/Task-Management-Application.git
```

### Open Project Folder

```bash
cd Task-Management-Application
```

### Install Dependencies

```bash
npm install
```

---

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE taskmanager;
```

Import the SQL file into phpMyAdmin or MySQL Workbench.

---

## Run Project

Start server:

```bash
node server/server.js
```

Open browser:

```bash
http://localhost:5000
```

---

## Screenshots

### Login Page
(Add Screenshot Here)

### Dashboard
(Add Screenshot Here)

---

## Future Improvements

- Dark Mode
- Due Dates
- Notifications
- Real-time Updates
- JWT Authentication
- Password Encryption

---

## Author

Abhay Singh

GitHub:
https://github.com/ai-abhay-tech