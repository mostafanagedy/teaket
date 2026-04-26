# IT Helpdesk System

A full-stack IT helpdesk web application built with React, Node.js, Express, MongoDB, and an MVC-oriented backend structure.

## Features

- JWT authentication stored in secure HTTP-only cookies
- User registration and login
- Role-based access for users and admins
- Users can create, view, update, and close their own tickets
- Admins can view all tickets, assign tickets, update priority, and resolve tickets
- Responsive React UI with React Router navigation
- Axios API layer with cookie support
- Mongoose models for users and tickets

## Project Structure

```text
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
frontend/
  src/
    api/
    components/
    pages/
    utils/
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create `backend/.env` from `backend/.env.example`:

```bash
cp backend/.env.example backend/.env
```

3. Update `MONGO_URI` and `JWT_SECRET` in `backend/.env`.

4. Run both apps:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` and the API runs on `http://localhost:5000`.

