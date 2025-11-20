# Task Manager with Role-Based Access ✨

A **modern, feature-rich MERN stack task management system** with **Material-UI design**, **interactive animations**, **data visualization**, and **role-based access control**. Users can register, login, and manage their own tasks, while admins can view and manage all tasks with a beautiful, responsive interface.

## 🚀 New Enhanced Features

### 🎨 Modern UI/UX with Material-UI
- **Beautiful Material Design** with custom theme
- **Smooth animations** using Framer Motion
- **Responsive design** for all device sizes
- **Interactive components** with hover effects and transitions
- **Toast notifications** for user feedback
- **Step-by-step forms** with guided experience

### 📊 Data Visualization
- **Interactive charts** showing task distribution
- **Statistics dashboard** with real-time metrics
- **Progress tracking** with visual indicators
- **Status-based color coding**

### 🔥 Interactive Features
- **Real-time notifications** with React Hot Toast
- **Confirmation dialogs** for destructive actions
- **Floating action buttons** for quick actions
- **Animated card layouts** with hover effects
- **Stepper components** for guided task creation
- **Live validation** with helpful error messages

### 🎭 Enhanced Forms
- **Multi-step task creation** with preview
- **Real-time validation** and error handling
- **Input helpers** and placeholders
- **Unsaved changes detection**
- **Password visibility toggles**

### 🎯 Advanced Dashboard
- **Statistics cards** with animated counters
- **Interactive charts** using Recharts
- **Advanced filtering** and search
- **Role-based task visibility**
- **Task status management** with inline editing
- **Delete confirmation dialogs**

## Features

### Authentication
- ✅ User Registration with validation
- ✅ User Login with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ Role-based access (user, admin)
- ✅ Protected routes

### Task Management
- ✅ Create, Edit, Delete tasks
- ✅ Task status management (pending, in-progress, completed)
- ✅ Role-based task visibility (users see only their tasks, admins see all)
- ✅ Search and filter functionality
- ✅ Responsive dashboard

### Security & Validation
- ✅ Input validation with JOI
- ✅ JWT token authentication
- ✅ Rate limiting
- ✅ CORS protection
- ✅ Helmet security headers

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **JOI** - Input validation
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

### Frontend
- **React** - User interface library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
task-manager/
├── backend/
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   ├── database.js         # SQLite database setup
│   ├── utils/
│   │   └── jwt.js          # JWT utilities
│   ├── middleware/
│   │   ├── auth.js         # Authentication middleware
│   │   └── validation.js   # Input validation middleware
│   ├── routes/
│   │   ├── auth.js         # Authentication routes
│   │   └── tasks.js        # Task management routes
│   └── .env                # Environment variables
├── frontend/
│   ├── package.json        # Frontend dependencies
│   ├── public/
│   │   └── index.html      # HTML template
│   └── src/
│       ├── App.js          # Main React component
│       ├── index.js        # React entry point
│       ├── context/
│       │   └── AuthContext.js # Authentication context
│       ├── components/
│       │   ├── Login.js        # Login component
│       │   ├── Register.js     # Registration component
│       │   ├── Dashboard.js    # Dashboard component
│       │   ├── CreateTask.js   # Create task component
│       │   ├── EditTask.js     # Edit task component
│       │   └── ProtectedRoute.js # Route protection
│       ├── utils/
│       │   └── api.js      # API utilities
│       └── styles/
│           ├── App.css     # Main styles
│           ├── Auth.css    # Authentication styles
│           ├── Dashboard.css # Dashboard styles
│           ├── TaskForm.css # Task form styles
│           └── index.css   # Global styles
└── README.md               # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRES_IN=24h
   CLIENT_URL=http://localhost:3000
   NODE_ENV=development
   ```

5. **Start the backend server:**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

   The backend server will start on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

   The frontend will start on http://localhost:3000

## API Endpoints

### Authentication Routes

#### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### POST /api/auth/login
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### GET /api/auth/profile
Get current user profile (requires authentication).

**Headers:**
```
Authorization: Bearer jwt-token-here
```

### Task Routes

All task routes require authentication token.

#### GET /api/tasks
Get tasks based on user role.

- **Users**: See only their own tasks
- **Admins**: See all tasks

#### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Task title",
  "description": "Task description",
  "status": "pending"
}
```

#### GET /api/tasks/:id
Get specific task by ID.

#### PUT /api/tasks/:id
Update a task.

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "in-progress"
}
```

#### DELETE /api/tasks/:id
Delete a task.

## Usage

1. **Start the application:**
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm start`

2. **Access the application:**
   - Open http://localhost:3000 in your browser

3. **Create an account:**
   - Click "Register" and fill in the form
   - Choose role: "user" or "admin"

4. **Login:**
   - Use your credentials to login
   - JWT token will be stored in localStorage

5. **Manage tasks:**
   - Create tasks from the dashboard
   - Edit/delete your own tasks
   - Admins can manage all tasks

## Default Admin Account

You can create an admin account during registration by selecting "admin" as the role, or manually update a user in the database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

## Security Features

- **Password Hashing**: Passwords are hashed using bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: All inputs are validated using JOI
- **Rate Limiting**: API requests are rate-limited
- **CORS Protection**: Configured for specific origins
- **Security Headers**: Helmet middleware for security headers
- **Role-Based Access**: Different permissions for users and admins

## Development

### Backend Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Database

The application uses SQLite3 database with two main tables:

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE CASCADE
);
```

## Troubleshooting

### Common Issues

1. **Port already in use:**
   - Change the PORT in backend/.env file
   - Or kill the process using port 5000

2. **Database errors:**
   - Delete the `taskmanager.db` file and restart the backend
   - The database will be recreated automatically

3. **CORS errors:**
   - Ensure CLIENT_URL in backend/.env matches your frontend URL
   - Check if backend server is running

4. **JWT token errors:**
   - Check if JWT_SECRET is properly configured
   - Ensure token is not expired

### Logs
Check the console logs for detailed error messages and API request/response information.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please check the troubleshooting section or create an issue in the repository.