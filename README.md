# My Chat App

A real-time chat app for connecting with friends and joining community rooms.

**Live demo:** [my-chat-app.onrender.com](https://my-chat-app.onrender.com/)

## The project

This began as a personal project and a way for me to learn Next.js. It was an older project that I recently refactored.

As the project grew, I found that Next.js brought along features this app did not need, and some of its conventions were not the right fit for how I wanted to build it. I split the application into separate frontend and backend projects: a focused React app for the interface and an Express API for application logic. That structure has made it easier for me to work on each part independently. More recently, AI tools have helped me iterate faster on fixes and UI redesigns while continuing to shape the project myself.

## Features

- **User profiles:** Set a username, bio, profile picture, and cover photo.
- **Friends:** Discover people, send friend requests, and accept or reject incoming requests.
- **Direct messages:** Chat with friends in real time.
- **Chat rooms:** Create rooms, customize their appearance, and choose public or private visibility.
- **Room invite links:** Room admins can create multiple invite links for private rooms. Links expire and can be managed or revoked in room settings.

## Technology

### Frontend

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Axios
- Iconify and Framer Motion

### Backend

- Node.js and TypeScript
- Express 5 REST API
- WebSockets for real-time messaging
- JSON Web Tokens and bcrypt for authentication
- Zod for validation
- Sanity client for data access

### Data and content management

- [Sanity](https://www.sanity.io/) stores application data, including users, rooms, friendships, chats, and messages.
- Sanity Studio provides the project’s content-management interface and schemas.

## Run locally

You’ll need Node.js, npm, and access to the configured Sanity project.

Configure the backend environment in `backend/.env` with the required JWT, port, environment, and Sanity credentials. Start the API:

```bash
cd backend
npm install
npm start
```

In another terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

To run Sanity Studio locally, start it in a third terminal:

```bash
cd sanity-studio
npm install
npm run dev
```

The Vite development server proxies `/api` and `/ws` requests to the backend on `localhost:3000`.
