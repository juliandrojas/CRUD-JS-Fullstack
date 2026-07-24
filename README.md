# CRUD JS Fullstack (React + Node.js + Prisma + Supabase)

Aplicación Fullstack para la gestión de usuarios conectada a una base de datos PostgreSQL alojada en Supabase.

## 🛠️ Tecnologías utilizadas

- **Frontend:** React, Vite, Axios, Bootstrap.
- **Backend:** Node.js, Express, Prisma ORM.
- **Base de datos:** PostgreSQL (Supabase).

## 🚀 Instrucciones de ejecución

### 1. Backend (Server)

```bash
cd server
npm install
# Crear archivo .env basado en .env.example con tu URL de Supabase
npx prisma db push
npm run dev
```

### 2. Frontend (Client)

```bash
cd client
npm install
npm run dev
# Crear archivo .env basado en .env.example con tu URL de Supabase
npx prisma db push
npm run dev
```
