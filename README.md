# Backend Dev API

## Purpose
This API allows authenticated users to manage their own projects and tasks.

## Data Models

### User
- username
- email
- password

### Project
- title
- description
- owner/user
- createdAt

### Task
- title
- description
- status
- priority
- dueDate
- project
- owner/user
- createdAt

## API Routes

### User Routes
POST /api/users/register
POST /api/users/login
GET /api/users/me

### Project Routes
GET /api/projects
GET /api/projects/:id
POST /api/projects
PUT /api/projects/:id
DELETE /api/projects/:id

### Task Routes
GET /api/tasks
GET /api/tasks/:id
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

## Authentication
Protected routes will require a JWT token.

Users should only be able to view, update, or delete their own projects and tasks.