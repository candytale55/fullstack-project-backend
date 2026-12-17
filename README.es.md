# 🧿 Language Learning — Full Stack MVP

Aplicación Full Stack desarrollada como proyecto final de **ThePower**.

El proyecto es un **MVP de una plataforma de estudio de idiomas orientada al usuario estudiante**. Permite registrarse e iniciar sesión, seleccionar un idioma y un curso, navegar por sus unidades y realizar actividades de estudio con contenido almacenado en MongoDB.

Actualmente incluye actividades de **conjugación de verbos portugueses y práctica de vocabulario** y seguimiento persistente del progreso del estudiante. Los catálogos muestran únicamente idiomas, cursos y unidades que tienen ejercicios asociados; el contenido preparado sin ejercicios permanece oculto hasta estar disponible.

> Documentación: 
> - [README](./README.md)
> - [Notas de desarrollo](./docs/notas_desarrollo.md)
> - [Justificación de requisitos](./docs/justificacion-requisitos.md)
> - [Correcciones tras el feedback](./docs/fix_feedback.md)

---

## Demo y repositorios

| | Frontend | Backend |
|---|---|---|
| **Vercel** | [Aplicación](https://fullstack-project-frontend-amber.vercel.app/) | [Vercel API / Healthcheck](https://fullstack-project-backend-bice.vercel.app/) |
| **GitHub** | [fullstack-project-frontend](https://github.com/candytale55/fullstack-project-frontend) | [fullstack-project-backend](https://github.com/candytale55/fullstack-project-backend) |

El frontend y el backend están desplegados de forma independiente en **Vercel** y se comunican mediante una API REST. También funciona en local.

---

## Flujo principal del MVP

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

El ejercicio de conjugación permite seleccionar el número de preguntas, responder, recibir feedback inmediato y repetir o finalizar la sesión. Al finalizar, guarda la actividad con la zona horaria del navegador para actualizar el progreso y el mapa de actividad.

---

## Screenshots

### Autenticación

| Register | Login |
|---|---|
| ![Register Screenshot](./docs/shots/scsh-01-register.png) | ![Login Screenshot](./docs/shots/scsh-02-login.png) |

### Idiomas y cursos

| Idiomas | Cursos |
|---|---|
| ![Languages Screenshot](./docs/shots/scsh-03-languages.png) | ![Courses Screenshot](./docs/shots/scsh-04-courses.png) |

### Curso y unidades

| Curso | Unidades |
|---|---|
| ![Course Screenshot](./docs/shots/scsh-05-course.png) | ![Units Screenshot](./docs/shots/scsh-06-units.png) |

### Ejercicio de conjugación

| Inicio | Respuesta | Final |
|---|---|---|
| ![Start Exercise Screenshot](./docs/shots/scsh-07-1-exercise-start.png) | ![Answer Exercise Screenshot](./docs/shots/scsh-07-2-exercise-answer.png) | ![End Exercise Screenshot](./docs/shots/scsh-07-3-end.png) |

### Dashboard actual

![Dashboard Screenshot](./docs/shots/scsh-08-dashboard.png)

---

## Tecnologías principales

**Frontend:** React, TypeScript, Vite, React Router y CSS Modules.  
**Backend:** Node.js, Express, TypeScript, MongoDB y Mongoose.

Más detalles técnicos: [notas_desarrollo.md](./docs/notas_desarrollo.md).

---

## Ejecución local

Usa Node.js 24 en ambos repositorios y una base de datos de desarrollo nueva para cargar los datos iniciales.

### 1. Backend

```bash
git clone https://github.com/candytale55/fullstack-project-backend.git
cd fullstack-project-backend
npm ci
```

Crear `.env` a partir de `.env.example`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/language_learning_dev
JWT_SECRET=<tu-clave-local>
FRONTEND_URL=http://localhost:5173
```

Configura las tres variables `CLOUDINARY_*` de la plantilla del backend si vas a cargar vocabulario con imágenes. Carga los datos iniciales una sola vez:

```bash
npm run seed:all
```

El seed completo incluye las conjugaciones y crea los usuarios de demostración requeridos por el proyecto, incluida una cuenta administradora. Ejecútalo en una base de datos de desarrollo o de pruebas. Usa `npm run seed:ptverbs` por separado solo cuando necesites cargar conjugaciones en un catálogo ya configurado.

Iniciar el servidor:

```bash
npm run dev
```

Backend local:

```text
http://localhost:3000
```

### 2. Frontend

```bash
git clone https://github.com/candytale55/fullstack-project-frontend.git
cd fullstack-project-frontend
npm ci
```

Crear `.env` a partir de `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

Iniciar:

```bash
npm run dev
```

Frontend local:

```text
http://localhost:5173
```

Las variables privadas no se almacenan en los repositorios. Los archivos `.env.example` sirven como referencia para la configuración. Incluí las variables que utilicé en el mensaje con la entrega del proyecto. 

---

## Estado

**MVP funcional**, enfocado en demostrar el flujo Full Stack principal del usuario estudiante (y pasar el curso).

Para detalles de arquitectura, seeds, autenticación, API, base de datos y decisiones de implementación, consultar [notas_desarrollo.md](./docs/notas_desarrollo.md).
