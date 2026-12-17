# 🧿 Language Learning — Full Stack MVP

[¿Quieres leer este README en español?](./README.es.md)

A full stack application developed as a final project for **ThePower**.

This MVP is a language-learning platform designed for students. Users can register and log in, choose a language and course, explore course units, and complete study activities backed by MongoDB.

The app currently includes **Portuguese verb conjugation and vocabulary practice** and persistent student progress tracking. Catalogs display only languages, courses, and units with available exercises. Prepared content without exercises stays hidden until it is ready.

> Documentation is currently available in Spanish.
> - [Development notes](./docs/notas_desarrollo.md)
> - [Requirements rationale](./docs/justificacion-requisitos.md)
> - [Post-feedback fixes](./docs/fix_feedback.md)

---

## Demo and Repositories

| | Frontend | Backend |
|---|---|---|
| **Vercel** | [Application](https://fullstack-project-frontend-amber.vercel.app/) | [API / Health check](https://fullstack-project-backend-bice.vercel.app/) |
| **GitHub** | [fullstack-project-frontend](https://github.com/candytale55/fullstack-project-frontend) | [fullstack-project-backend](https://github.com/candytale55/fullstack-project-backend) |

The frontend and backend are deployed independently on **Vercel** and communicate through a REST API. The project also runs locally.

---

## Main MVP Flow

```text
Register / Login
       ↓
   Languages
       ↓
    Courses
       ↓
     Units
       ↓
   Exercise
```

In the conjugation exercise, students choose how many questions to answer, submit responses, get immediate feedback, and repeat or finish the session. When they finish, the app saves the activity using the browser's time zone to update their progress and activity map.

---

## Screenshots

### Authentication

| Register | Login |
|---|---|
| ![Register Screenshot](./docs/shots/scsh-01-register.png) | ![Login Screenshot](./docs/shots/scsh-02-login.png) |

### Languages and Courses

| Languages | Courses |
|---|---|
| ![Languages Screenshot](./docs/shots/scsh-03-languages.png) | ![Courses Screenshot](./docs/shots/scsh-04-courses.png) |

### Course and Units

| Course | Units |
|---|---|
| ![Course Screenshot](./docs/shots/scsh-05-course.png) | ![Units Screenshot](./docs/shots/scsh-06-units.png) |

### Conjugation Exercise

| Start | Answer | Finish |
|---|---|---|
| ![Start Exercise Screenshot](./docs/shots/scsh-07-1-exercise-start.png) | ![Answer Exercise Screenshot](./docs/shots/scsh-07-2-exercise-answer.png) | ![End Exercise Screenshot](./docs/shots/scsh-07-3-end.png) |

### Current Dashboard

![Dashboard Screenshot](./docs/shots/scsh-08-dashboard.png)

---

## Core Technologies

**Frontend:** React, TypeScript, Vite, React Router, and CSS Modules.
**Backend:** Node.js, Express, TypeScript, MongoDB, and Mongoose.

For technical details, see the [development notes](./docs/notas_desarrollo.md).

---

## Run Locally

Use Node.js 24 for both repositories. Use a fresh development database for the seed data.

### 1. Backend

```bash
git clone https://github.com/candytale55/fullstack-project-backend.git
cd fullstack-project-backend
npm ci
```

Create a `.env` file based on `.env.example`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/language_learning_dev
JWT_SECRET=<your-local-secret>
FRONTEND_URL=http://localhost:5173
```

Set the three `CLOUDINARY_*` values from the backend template when seeding vocabulary with images. Then load the initial data once:

```bash
npm run seed:all
```

The full seed includes Portuguese conjugations and creates the demo users required for the course project, including an administrator. Run it against a development or test database. Use `npm run seed:ptverbs` separately only when you need to load conjugations into an already configured catalog.

Start the server:

```bash
npm run dev
```

The local backend runs at:

```text
http://localhost:3000
```

### 2. Frontend

```bash
git clone https://github.com/candytale55/fullstack-project-frontend.git
cd fullstack-project-frontend
npm ci
```

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

Start the app:

```bash
npm run dev
```

The local frontend runs at:

```text
http://localhost:5173
```

Private environment variables are not stored in the repositories. The `.env.example` files provide a configuration template. The project handoff included the variable values used for deployment.

---

## Status

**Functional MVP** focused on demonstrating the core full stack student experience.

For details on architecture, seed scripts, authentication, the API, database, and implementation decisions, see the [development notes](./docs/notas_desarrollo.md).
