# Habit Tracker

Tecnologías utilizadas:

- Backend: Node.js + Express + MongoDB
- Frontend: Next.js + Redux Toolkit
- Base de datos: MongoDB Atlas

## Estructura del Proyecto Habitos

```
/backend
/frontend
README.md
```

El proyecto se organizó en una capeta principal y dos sub-carpetas:

- Habitos → Contiene el backend y frontend.
- backend → Contiene la API REST y conexión a MongoDB.
- frontend → Aplicación en NextJS con integración Redux.

## Ejecución del Proyecto

### Backend

Entrar a la carpeta:

```
cd backend
```

Instalar dependencias:

```
npm install
```

Crear archivo `.env` con:

```
PORT=5000
MONGO_URI=tu_cadena_de_conexion_MongoDB
```

Ejecutar servidor:

```
npm run dev
```

El backend correra en:

```
http://localhost:5000
```

Endpoint implementado:

```
GET /api/habits
```

---

### Frontend

Entrar a la carpeta:

```
cd frontend
```

Instalar dependencias:

```
npm install
```

Ejecutar:

```
npm run dev
```

El frontend correra en:

```
http://localhost:3000
```

El frontend realiza una petición GET al backend para obtener todos los hábitos almacenados en la base de datos.

---

## Funcionalidades Implementadas

✔ Configuración inicial de NextJS  
✔ Integración de Redux Toolkit  
✔ Configuración de store y slice  
✔ Integración de request GET al backend  
✔ Conexión a MongoDB Atlas  
✔ Organización del proyecto en carpetas backend y frontend  

---

## Semana 4

Implementación de:

- Botón "Done" ahora funcional para marcar hábitos completados
- Endpoint PUT /api/habits/:id/complete
- Barra de progreso dinámica basada en el streak
- Integración frontend (Next.js) con backend (Express + MongoDB)

## Semana 5

En esta semana se implementaron mejoras importantes en el proyecto Habit Tracker, enfocadas en la seguridad y la interacción completa entre frontend y backend.

### Autenticación
- Se implementó registro de usuarios con encriptación de contraseñas usando bcrypt.
- Se desarrolló el login de usuarios con generación de token JWT.
- Se protegieron las rutas del backend mediante middleware de autenticación.

### Integración Frontend - Backend
- Se integró el login desde el frontend en Next.js.
- Se almacenó el token en el navegador (localStorage).
- Se envía el token en cada petición al backend para acceder a rutas protegidas.

### Gestión de hábitos
- Se implementó la visualización de hábitos desde el backend.
- Se agregó la funcionalidad para marcar hábitos como completados (Done).
- Se desarrolló el flujo para crear nuevos hábitos desde el frontend.
