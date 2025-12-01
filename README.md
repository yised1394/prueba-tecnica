Aquí tienes un **README general**, profesional y completo, que cubre **backend + frontend**, describe decisiones técnicas y explica cómo levantar todo el proyecto.
Puedes copiarlo tal cual a tu repositorio.

---

# 📘 Proyecto: Gestión de Usuarios, Proyectos, Tarifas y Tareas

Este proyecto implementa una solución completa que incluye **backend + frontend**, cumpliendo el siguiente requerimiento:

* Diseñar una **base de datos** para manejar usuarios, proyectos, tarifas por proyecto y tareas.
* Construir una **API REST** que permita obtener el **listado de tareas de un usuario**, junto con el proyecto y el valor calculado.
* Crear una **vista web** donde se visualice ese listado.

El objetivo es mostrar una arquitectura simple pero sólida, con buenas prácticas, tipado estricto, documentación y datos de prueba.

---

# 📂 Estructura del proyecto

```
/project-root
   /backend
      ...código del API
   /frontend
      ...vista web o documentación visual
   README.md
```

---

# 🧱 Tecnologías utilizadas

## 🔹 Backend

* **Node.js + TypeScript** — ejecución robusta con tipado estricto.
* **Fastify** — servidor HTTP de alto rendimiento.
* **PostgreSQL** — base de datos relacional confiable y con gran capacidad para relaciones complejas.
* **TypeORM** — ORM para entidades, migraciones y seed data.
* **dotenv** — manejo de variables de entorno.
* **Swagger (Fastify-Swagger)** — documentación automática y vista web para la API.

## 🔹 Frontend

Dependiendo de tu implementación, aquí puedes ajustar, pero generalmente:

* **HTML + CSS + JS** o **framework ligero**
* **Swagger UI** o componente web para consumir el endpoint principal.

---

# 🗄️ Diseño de la base de datos

El modelo relacional cumple con la necesidad principal:
**un usuario puede estar en múltiples proyectos y tener tarifas distintas por proyecto**, además de registrar tareas.

### Tablas principales:

1. **users**
2. **projects**
3. **user_project_rates** *(tabla puente con la tarifa)*
4. **tasks** (relacionadas a usuario + proyecto)

### Relaciones clave:

* User ↔ Project = **muchos a muchos** con datos adicionales → `user_project_rates`
* User 1 → N Tasks
* Project 1 → N Tasks

---

# 🌱 Seed Data

El backend incluye **datos seed** que cargan automáticamente:

* Usuarios de ejemplo
* Proyectos
* Tarifas por usuario/proyecto
* Tareas con horarios válidos

Esto permite levantar el sistema y probarlo inmediatamente sin crear datos manualmente.

---

# 🔌 API REST

La arquitectura del backend está organizada por capas:

* **Routes**: definen endpoints
* **Controllers**: validan inputs
* **Services**: lógica de negocio
* **Entities**: mapeo a tablas de BD

### Endpoint principal del ejercicio:

```
GET /api/v1/users/:id/tasks
```

Este endpoint retorna:

* Información de cada tarea
* Proyecto asociado
* Tarifa del usuario en ese proyecto
* **Valor total calculado** (horas * tarifa)

Incluye filtros opcionales como fechas, paginación u orden.

### Documentación

Swagger disponible en:

```
/docs
```

---

# 🌐 Vista Web (Frontend)

El frontend se encarga de:

* Consumir el endpoint `GET /api/v1/users/:id/tasks`
* Mostrar las tareas del usuario junto con:

  * Proyecto
  * Horas trabajadas
  * Tarifa
  * Valor total

La vista está pensada para que **el equipo técnico** pueda validar el comportamiento de la API, no como un producto final.

---

# ▶️ Instrucciones para correr el proyecto

## 1️⃣ Clonar el repositorio

```bash
git clone <repo-url>
cd project-root
```

---

## 2️⃣ Levantar el backend

### Instalar dependencias:

```bash
cd backend
npm install
```

### Configurar variables de entorno:

Crear un archivo `.env` basado en `.env.example`:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=practica
PORT=3000
```

### Ejecutar migraciones:

```bash
npm run migration:run
```

### Cargar seeds:

```bash
npm run seed
```

### Iniciar servidor:

```bash
npm run dev
```

El backend quedará en:

```
http://localhost:3000
```

Documentación API:

```
http://localhost:3000/docs
```

---

## 3️⃣ Levantar el frontend

Dependiendo de tu implementación:

```bash
cd frontend
npm install
npm run dev
```

O abrir el archivo `index.html` directamente.

---

# 🔄 Cómo interactúan los componentes

1. El **frontend** o cualquier cliente hace una petición HTTP.
2. La **API Fastify** recibe la solicitud y la pasa al controller.
3. El **controller** valida parámetros y llama al service.
4. El **service** usa **TypeORM** para consultar PostgreSQL.
5. Se unen tareas, proyectos y tarifas, se calcula el valor total.
6. El backend responde con un JSON listo para mostrar en el frontend.

---

# 🧪 Testing manual

Puedes probar el endpoint principal desde:

* Swagger UI
* Postman
* Desde la propia vista web del frontend

Ejemplo:

```
GET /api/v1/users/1/tasks
```

Devolverá un JSON con todas las tareas del usuario 1.

---

# 📦 Scripts útiles

### Backend

| Comando                      | Acción                                 |
| ---------------------------- | -------------------------------------- |
| `npm run dev`                | Levanta el servidor en modo desarrollo |
| `npm run build`              | Compila TypeScript a JavaScript        |
| `npm run migration:run`      | Ejecuta migraciones                    |
| `npm run seed`               | Carga datos de prueba                  |
| `npm run migration:generate` | Genera una nueva migración             |

### Frontend

(Depende del framework, ajustar según tu caso)

---

# 📝 Conclusiones

Este proyecto demuestra:

* Diseño de base de datos relacional correcto
* Implementación de API REST modular y escalable
* Uso de TypeScript para seguridad y mantenibilidad
* Seed data para testing rápido
* Documentación integrada con Swagger
* Vista web funcional para validar los resultados

