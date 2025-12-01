# React User Tasks (config sin Tailwind)

Proyecto React + Vite + TypeScript ya configurado SIN Tailwind para evitar el error:

> Cannot find module 'tailwindcss' (postcss.config.js)

## Cómo usar este zip

1. Descomprime el zip en una carpeta nueva, por ejemplo:

   `C:/Users/USUARIO/Documents/proyectos/react-user-tasks-fixed`

2. En la terminal:

```bash
cd C:/Users/USUARIO/Documents/proyectos/react-user-tasks-fixed
npm install
npm run dev
```

3. Asegúrate de que tu backend esté corriendo en `http://localhost:3000`
   con el endpoint:

   `GET /users/:userId/tasks`

El componente principal está en:

- `src/UserTasksPage.tsx`
- `src/UserTasksPage.css`

`postcss.config.js` está definido localmente sin Tailwind, por lo que Vite
no sube a buscar la configuración de la carpeta padre.
