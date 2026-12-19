# InternTrack – MERN Internship Application Tracker

A beginner-friendly full-stack app to organise internship applications.

## Features
- Add, view, edit and delete internship applications
- Track Applied, Interview, Offer and Rejected statuses
- Search by company, role or location
- Dashboard summary cards
- Form validation and API error handling

## Stack
MongoDB, Mongoose, Express, Node.js, React and Vite.

## Setup
1. Install Node.js LTS and have MongoDB Atlas or local MongoDB ready.
2. Extract this ZIP and open `InternTrack_MERN` in VS Code.
3. In the project-root terminal run:
   ```bash
   npm install
   npm run install-all
   ```
4. Copy `backend/.env.example` to `backend/.env`.
5. Put your own MongoDB connection string in `backend/.env` as `MONGO_URI=...`. Never share the password or upload `.env` to GitHub.
6. From the project root run:
   ```bash
   npm run dev
   ```
7. Open http://localhost:5173. Backend runs at http://localhost:5000.

## API
- GET `/api/applications?search=term`
- POST `/api/applications`
- GET `/api/applications/:id`
- PUT `/api/applications/:id`
- DELETE `/api/applications/:id`

## Test checklist
Add an application; try missing company/role; edit it; change status; delete it; refresh and confirm saved data remains.

## Code0 documentation
During development, use the required Code0 VS Code extension. Record 3–5 tasks you actually performed with it, what it suggested, what you independently checked, and the outcome. Do not claim tasks you did not perform.

## Limitations
No user login/authentication. MongoDB must be reachable. This is a learning/demo project, not a production service.
