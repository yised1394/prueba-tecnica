# 📘 Proyecto: Gestión de Usuarios, Proyectos, Tarifas y Tareas

Este proyecto implementa una solución completa con **backend (Node + Fastify + PostgreSQL)** y **frontend (React)**.
La aplicación permite gestionar usuarios, proyectos, tarifas y tareas, y visualizar el listado de tareas de un usuario junto con el proyecto y el valor calculado.

---

# 📂 Estructura del repositorio

```
/project-root
   /backend        → API REST con Fastify + TypeORM + PostgreSQL
   /frontend       → Aplicación web en React
   README.md
```

---

# 🧱 Tecnologías utilizadas

## 🔹 Backend

* **Node.js + TypeScript** — tipado estricto y mantenible.
* **Fastify** — framework web rápido y moderno.
* **PostgreSQL** — base de datos robusta ideal para relaciones complejas.
* **TypeORM** — entidades, migraciones y seeds.
* **Swagger (Fastify-Swagger)** — documentación automática.
* **dotenv** — manejo de variables de entorno.

## 🔹 Frontend (React)

* **React + Vite** (o CRA, según tu proyecto) — interfaz rápida y modular.
* **Axios o fetch** — consumo del backend.
* **Tailwind / CSS Modules / Styled Components** (según tu implementación).
* **Componentes reutilizables** y separación por vistas y servicios.

---

# 🗄️ Diseño de la base de datos

El modelo relacional resuelve el requerimiento:

> Un usuario puede estar en varios proyectos y tener tarifas distintas en cada uno, además de registrar tareas.

### Tablas

* **users**
* **projects**
* **user_project_rates** (tabla puente con tarifa)
* **tasks**

### Relaciones

* Users ↔ Projects = **many-to-many**, pero con información adicional (tarifa) → tabla intermedia
* Users 1 → N Tasks
* Projects 1 → N Tasks

Esta estructura permite consultar en una sola solicitud:
**usuario → tareas → proyecto → tarifa → valor total**.

---

# 🌱 Seed Data

El backend incluye un sistema de **seeds** que:

* Carga usuarios de ejemplo
* Crea proyectos
* Inserta las tarifas por usuario/proyecto
* Genera tareas realistas

Beneficios:

* Permite probar el sistema sin crear datos manualmente
* Garantiza consistencia en las relaciones
* Deja el entorno listo en segundos para cualquier desarrollador

---

# 🔌 API REST

### Arquitectura en capas:

* **Routes** → definen endpoints
* **Controllers** → validan datos
* **Services** → lógica de negocio
* **Entities** → esquema de base de datos

### Endpoint principal:

```
GET /api/v1/users/:id/tasks
```

Devuelve:

* Tarea
* Proyecto
* Tarifa del usuario
* Horas trabajadas
* **Valor total** (horas × tarifa)

### Documentación API (Swagger)

Disponible en:

```
/docs
```

---

# 🌐 Frontend (React)

El frontend en React se encarga de:

* Consumir el endpoint `GET /api/v1/users/:id/tasks`
* Mostrar el listado de tareas en una tabla o lista
* Mostrar información enriquecida:

  * Nombre de proyecto
  * Fecha de inicio y fin
  * Horas trabajadas
  * Tarifa aplicada
  * Total calculado

### Estructura típica:

```
/src
   /components
   /pages
   /services  → cliente axios/fetch
   /hooks
   /styles
```

### Flujo del frontend:

1. El componente principal llama al **servicio de API**.
2. La API devuelve un JSON con tareas + proyecto + tarifa.
3. React renderiza la información en pantalla de forma clara.

---

# ▶️ Cómo correr el proyecto

## 1️⃣ Clonar el repositorio

```bash
git clone <repo-url>
cd project-root
```

---

## 2️⃣ Levantar el backend

```bash
cd backend
npm install
```

Configurar `.env` (basado en `.env.example`):

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=practica
PORT=3000
```

Ejecutar migraciones:

```bash
npm run migration:run
```

Cargar seed data:

```bash
npm run seed
```

Iniciar servidor:

```bash
npm run dev
```

Backend disponible en:

```
http://localhost:3000
```

Documentación:

```
http://localhost:3000/docs
```

---

## 3️⃣ Levantar el frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend generalmente quedará en:

```
http://localhost:5173
```

(o el puerto que defina Vite)

---

# 🔄 Interacción del sistema

1. **React** realiza una petición al backend.
2. El backend recibe la solicitud y usa **TypeORM** para consultar PostgreSQL.
3. Se unen tareas, proyectos y tarifas.
4. El backend calcula el valor total de cada tarea.
5. La API responde con un JSON completo.
6. React renderiza ese contenido en pantalla.

---

# 🧪 Pruebas manuales

Puedes probar la API desde:

* Swagger
* Frontend
* Postman / Insomnia

Ejemplo:

```
GET /api/v1/users/1/tasks
```

---

# 📦 Scripts útiles

### Backend

| Comando                 | Función                     |
| ----------------------- | --------------------------- |
| `npm run dev`           | Inicia servidor en modo dev |
| `npm run build`         | Compila TypeScript          |
| `npm run migration:run` | Ejecuta migraciones         |
| `npm run seed`          | Inserta datos de ejemplo    |

### Frontend

| Comando           | Función                        |
| ----------------- | ------------------------------ |
| `npm run dev`     | Levanta servidor de desarrollo |
| `npm run build`   | Compila la app                 |
| `npm run preview` | Previsualiza build             |

---

# 🎯 Conclusión

Esta solución completa incluye:

* Backend modular, tipado y escalable
* Base de datos relacional sólida con relaciones correctas
* Seeds para testing inmediato
* API documentada
* Frontend en React para visualizar el flujo completo

