# Exercise Tracker

A full-stack web application developed for CS290 – Web Development at Oregon State University. The application allows users to log and manage their exercises.

## Features

- Create, view, update, and delete exercise records
- Track exercise name, repetitions, weight, unit, and date
- Display exercise records in a table
- REST API with input validation
- Persistent data storage using MongoDB

## Technologies

- React, React Router, and Vite
- Node.js and Express
- MongoDB and Mongoose
- JavaScript, HTML, and CSS

## Project Structure

- `frontend-react/` – React user interface
- `backend-rest/` – REST API and database model

## Running Locally

Install Node.js and ensure a MongoDB instance is available.

In `backend-rest/`, create a `.env` file with:

```env
PORT=3000
MONGODB_CONNECT_STRING=your_mongodb_connection_string
```

Start the backend:

```bash
cd backend-rest
npm install
npm start
```

In a separate terminal, start the frontend:

```bash
cd frontend-react
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Acknowledgments

Developed as part of Oregon State University's CS290 coursework.
