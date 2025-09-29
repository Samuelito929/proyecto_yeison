# 📌 Team To-Do

Aplicación web desarrollada en **React** que permite gestionar tareas de forma colaborativa con autenticación básica y persistencia de datos usando **JSON Server**. El sistema incluye **login/logout**, **rutas protegidas**, **manejo de estados de carga y error**, **notificaciones con Toastify** y una **interfaz moderna con TailwindCSS**.

La base de datos se simula con `db.json`, donde se almacenan los usuarios y las tareas. Solo los usuarios registrados en `usuarios` pueden iniciar sesión. Una vez autenticados, pueden crear, buscar, completar y eliminar tareas, las cuales se guardan en el recurso `tareas`.

---

### ⚙️ Instalación y ejecución
1. Clona el repositorio y entra en la carpeta:
   ```bash
   git clone https://github.com/tu-usuario/team-todo.git
   cd team-todo
   ```
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de datos:
   ```bash
   npx json-server --watch db.json --port 5000
   ```
   (se abre en `http://localhost:5000`)
4. Inicia la aplicación:
   ```bash
   npm run dev
   ```
   (se abre en `http://localhost:5173`)

---

### 🔑 Autenticación
Los usuarios están definidos en `db.json`. Ejemplo:
```json
"usuarios": [
  { "id": "1", "nombre": "Samuel", "password": "1234" },
  { "id": "2", "nombre": "Maria", "password": "5678" }
]
```
Si el usuario y la contraseña son correctos, se accede a las tareas; si no, se muestra un error y se permanece en `/login`.

---

### ✅ Funcionalidades principales
- Login y Logout con redirección automática.
- Rutas protegidas (solo accesibles con usuario autenticado).
- CRUD de tareas: agregar, buscar, completar y eliminar.
- Persistencia real con JSON Server.
- Notificaciones flotantes con Toastify (éxito, error, advertencia).
- Manejo de estados de carga y error en cada petición.
- UI moderna con TailwindCSS y animaciones con Framer Motion.

---

### 📂 Estructura del proyecto
```
src/
 ├── assets/              # imágenes, íconos, logos
 ├── components/          # componentes reutilizables
 │    ├── Formulariotareas.jsx
 │    ├── Listatareas.jsx
 │    ├── Login.jsx
 │    ├── RutaPrivada.jsx
 │    ├── SearchInput.jsx
 │    └── TareaIndividual.jsx
 ├── hooks/               # custom hooks
 │    └── useTasks.js
 ├── App.jsx              # componente principal
 ├── App.css              # estilos generales
 ├── index.css            # estilos base de Tailwind
 └── main.jsx             # punto de entrada
db.json                   # base de datos para json-server


👉 Con esto tienes un proyecto completo, listo para usarse como **base de un gestor de tareas con autenticación simulada**.
