# Team Task Manager

A simple team task management web app with user registration, role-based login, project creation, task tracking, sorting, and a dashboard with task statistics.

## Features

- Register and login as an Admin or Employee
- Admin-only controls for creating projects and adding tasks
- View recent tasks with priority, status, and due date
- Mark tasks as completed
- Delete tasks
- Sort tasks by priority
- Task statistics chart
- Sign out from the dashboard

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: bcryptjs and JSON Web Token
- Charts: Chart.js

## Project Structure

```text
team task manager/
+-- client/
|   +-- index.html
|   +-- login.html
|   +-- tasks.html
|   +-- script.js
|   +-- tasks.js
|   +-- style.css
|   +-- task.css
+-- server/
    +-- models/
    +-- routes/
    +-- package.json
    +-- server.js
```

## Setup

1. Clone the repository:

```bash
git clone https://github.com/YashYadav280/Team-Task-Manager.git
cd Team-Task-Manager/server
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file inside the `server` folder:

```env
MONGO_URL=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=your_secret_key
```

For deployment, use a MongoDB Atlas connection string for `MONGO_URL`.

4. Start the server:

```bash
npm start
```

5. Open the app:

```text
http://localhost:5000
```

## Usage

Register a new account and choose either Employee or Admin. Admin users can create projects and add tasks. Employee users can view the dashboard without admin-only controls.

## API Routes

- `POST /api/auth/register` - Register a user
- `POST /api/auth/login` - Login a user
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a project

## Notes

- Do not commit `.env` files because they contain secrets.
- Do not commit `node_modules`; install dependencies with `npm install`.
