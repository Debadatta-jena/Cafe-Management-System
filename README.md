# Cafe Manager - Full Stack Application

A full-stack Cafe Manager application built with React, Node.js, Express, and MySQL.

## Features

- User authentication (register, login, logout)
- Create, read, update, and delete cafe menu items
- Role-based access control (user/admin)
- Responsive design
- Modern UI with cafe-themed styling

## Tech Stack

### Frontend
- React
- React Router
- Axios
- Vite

### Backend
- Node.js
- Express
- MySQL (with Sequelize ORM)
- JWT for authentication

## Prerequisites

- Node.js (v14 or higher)
- MySQL server
- npm or yarn

## Installation

1. Clone the repository
2. Install backend dependencies:
   ```
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd client
   npm install
   ```

## Database Setup

1. Make sure MySQL server is running on your system
2. Create a MySQL database named `cf`:
   ```sql
   CREATE DATABASE cf;
   ```
3. Make sure the root user has password 'root' or update the credentials in `server/config/config.env`:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=root
   DB_NAME=cf
   ```
4. If you're using a different username or password, update the values in `server/config/config.env` accordingly.

## Running the Application

### Development Mode

To run both frontend and backend concurrently:
```
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

### Backend Only
```
npm run server
```

### Frontend Only
```
cd client
npm run dev
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Users (Admin only)
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get single user
- POST `/api/users` - Create user
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

### Menu Items
- GET `/api/posts` - Get all menu items
- GET `/api/posts/:id` - Get single menu item
- POST `/api/posts` - Create menu item (authenticated)
- PUT `/api/posts/:id` - Update menu item (authenticated)
- DELETE `/api/posts/:id` - Delete menu item (authenticated)

## Environment Variables

Create a `config.env` file in the `server/config` directory with the following variables:

```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=cf
JWT_SECRET=your_jwt_secret_key_here
```