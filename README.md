# ✅ Gestión de Tareas — Full Stack App

Aplicación web full stack para gestión de tareas con CRUD completo, filtros por estado y prioridad, búsqueda en tiempo real y ordenamiento. Backend en **C# / ASP.NET Core 8** con **SQL Server**, frontend en **HTML / CSS / JavaScript**.

---

## 🚀 Tecnologías

**Backend:**
- C# / .NET 8
- ASP.NET Core Web API
- Entity Framework Core 8
- SQL Server
- Swagger (Swashbuckle)

**Frontend:**
- HTML5
- CSS3 (diseño responsive)
- JavaScript (Fetch API)

---

## 📋 Funcionalidades

- ✅ CRUD completo de tareas (Crear, Leer, Actualizar, Eliminar)
- ✅ Estados: Pendiente, En progreso, Completada
- ✅ Prioridades: Baja, Media, Alta
- ✅ Filtros por estado con contadores en tiempo real
- ✅ Búsqueda por título y descripción
- ✅ Ordenar por fecha, prioridad o estado
- ✅ Validaciones en backend y frontend
- ✅ Animaciones y transiciones en la interfaz
- ✅ Diseño responsive (desktop y mobile)
- ✅ Documentación interactiva con Swagger

---

## 🛠️ Requisitos previos

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [SQL Server Express](https://www.microsoft.com/sql-server/sql-server-downloads)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) (Community Edition)
- Un navegador moderno (Chrome, Firefox, Edge)

---

## ⚙️ Instalación y configuración

**1. Cloná el repositorio**

```bash
git clone https://github.com/Makuharg/GestionTareasApp.git
cd GestionTareasApp
```

**2. Configurá la conexión a SQL Server**

Abrí `GestionTareasAPI/appsettings.json` y verificá la connection string:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=TareasDB;Trusted_Connection=true;TrustServerCertificate=true;"
  }
}
```

**3. Creá la base de datos**

Abrí la Consola del Administrador de paquetes en Visual Studio y ejecutá:

```
Update-Database
```

**4. Ejecutá el backend**

Presioná `F5` en Visual Studio. La API estará disponible en `https://localhost:7048` con Swagger.

**5. Abrí el frontend**

Abrí `frontend/index.html` en el navegador. Si el puerto de tu API es diferente a 7048, cambialo en `frontend/js/app.js`.

---

## 📦 Ejemplo de uso

**Crear una tarea:**

```http
POST /api/tareas
Content-Type: application/json

{
  "titulo": "Configurar base de datos",
  "descripcion": "Crear tablas para el módulo de usuarios",
  "prioridad": "Alta",
  "estado": "Pendiente"
}
```

**Respuesta (201 Created):**

```json
{
  "id": 1,
  "titulo": "Configurar base de datos",
  "descripcion": "Crear tablas para el módulo de usuarios",
  "prioridad": "Alta",
  "estado": "Pendiente",
  "fechaCreacion": "2026-04-30T10:30:00"
}
```

---

## 📁 Estructura del proyecto

```
GestionTareasApp/
├── GestionTareasAPI/              → Backend (C# / ASP.NET Core)
│   ├── Controllers/
│   │   └── TareasController.cs    → Endpoints del CRUD + filtros
│   ├── Data/
│   │   └── ApplicationDbContext.cs → Conexión con la base de datos
│   ├── Models/
│   │   ├── Tarea.cs               → Modelo con validaciones
│   │   ├── EstadoTarea.cs         → Enum de estados
│   │   └── PrioridadTarea.cs      → Enum de prioridades
│   ├── Program.cs                  → Configuración (CORS, Swagger, EF)
│   └── appsettings.json           → Connection string
├── frontend/                       → Frontend (HTML / CSS / JS)
│   ├── index.html                  → Estructura de la app
│   ├── css/
│   │   └── styles.css              → Estilos y animaciones
│   └── js/
│       └── app.js                  → Lógica (fetch, filtros, búsqueda)
└── README.md
```

---

## 🧠 Conceptos aplicados

- Patrón **MVC** (Model - View - Controller)
- **Programación Orientada a Objetos** (POO)
- **Entity Framework Core** con Code First y migraciones
- **Enums** para estados y prioridades
- **CORS** para comunicación frontend ↔ backend
- **Fetch API** para peticiones HTTP desde JavaScript
- **Data Annotations** para validaciones
- **Inyección de dependencias**
- **Operaciones asincrónicas** (async/await en C# y JS)
- **Diseño responsive** con CSS

---

## 👤 Autor

**Marcos Gonzalvez**

- GitHub: [@Makuharg](https://github.com/Makuharg)
- Portfolio: [makuharg.github.io/portfolio](https://makuharg.github.io/portfolio)

---

## 📄 Licencia

Este proyecto es de uso libre con fines educativos y de portfolio.
