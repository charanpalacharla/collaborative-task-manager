\# Collaborative Task Manager



\## Overview

A full-stack collaborative task management application where multiple users can create, assign, and update tasks with real-time synchronization.



The application demonstrates real-world concepts such as CRUD operations, persistent storage, and real-time collaboration using WebSockets.



\## Features

\- Create, view, and update tasks

\- Task status management (To Do → Completed)

\- Task assignment to team members

\- Real-time updates using Socket.io

\- Persistent data storage using MongoDB

\- Responsive frontend



\## Tech Stack

\### Frontend

\- React

\- TypeScript

\- Vite

\- Socket.io Client



\### Backend

\- Node.js

\- Express

\- TypeScript

\- MongoDB (Mongoose)

\- Socket.io



\## Real-Time Collaboration

Socket.io is initialized on the backend and emits events after successful database operations.  

All connected clients receive updates instantly, ensuring a single source of truth and preventing duplicate UI updates.



\## Architecture

\- Backend follows Controller–Route separation

\- MongoDB handles persistent storage

\- Frontend consumes REST APIs and listens to socket events



\## How to Run Locally



\### Backend

```bash

cd backend

npm install

npm run dev

\### Frontend

cd frontend

npm install

npm run dev



