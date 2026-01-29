# Simple API

A simple, high-performance REST API built with [ElysiaJS](https://elysiajs.com/) and [Bun](https://bun.sh/), using [Prisma](https://www.prisma.io/) as the ORM.

[English](#english) | [Español](#español)

---

<a name="english"></a>
## English Documentation

### Prerequisites

- [Bun](https://bun.sh/) (v1.3.6 or later)
- [PostgreSQL](https://www.postgresql.org/) database

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository_url>
    cd simple-api
    ```

2.  Install dependencies:
    ```bash
    bun install
    ```

### Configuration

Create a `.env` file in the root directory and configure your environment variables. You can use the example below:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/database_name?schema=public"
```

**Variables:**
- `DATABASE_URL`: The connection string for your PostgreSQL database.

### Running the Project

**Development Mode:**
To run the server in development mode with hot reloading:
```bash
bun run dev
```

**Production Mode:**
To build and start the server for production:
```bash
bun run build
bun start
```

The server will start at `http://localhost:3000` (by default).

### API Reference

#### Users

| Method | Endpoint      | Description           | Body Parameters (JSON)       |
| :----- | :------------ | :-------------------- | :--------------------------- |
| `GET`  | `/users`      | List all users        | -                            |
| `POST` | `/users`      | Create a new user     | `nombre`, `Email`, `Bio`     |
| `PUT`  | `/users/:id`  | Update a user by ID   | `nombre`, `Email`, `Bio`     |
| `DELETE`| `/users/:id` | Delete a user by ID   | -                            |

**User Model:**
```json
{
  "id": "uuid",
  "nombre": "String",
  "Email": "String",
  "Bio": "String | null"
}
```

---

<a name="español"></a>
## Documentación en Español

### Prerrequisitos

- [Bun](https://bun.sh/) (v1.3.6 o posterior)
- Base de datos [PostgreSQL](https://www.postgresql.org/)

### Instalación

1.  Clonar el repositorio:
    ```bash
    git clone <url_del_repositorio>
    cd simple-api
    ```

2.  Instalar dependencias:
    ```bash
    bun install
    ```

### Configuración

Crea un archivo `.env` en el directorio raíz y configura tus variables de entorno. Puedes usar el siguiente ejemplo:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/nombre_base_datos?schema=public"
```

**Variables:**
- `DATABASE_URL`: La cadena de conexión para tu base de datos PostgreSQL.

### Ejecutando el Proyecto

**Modo de Desarrollo:**
Para ejecutar el servidor en modo de desarrollo con recarga en caliente (hot reloading):
```bash
bun run dev
```

**Modo de Producción:**
Para construir e iniciar el servidor para producción:
```bash
bun run build
bun start
```

El servidor se iniciará en `http://localhost:3000` (por defecto).

### Referencia de la API

#### Usuarios (Users)

| Método | Endpoint      | Descripción           | Parámetros del Cuerpo (JSON) |
| :----- | :------------ | :-------------------- | :--------------------------- |
| `GET`  | `/users`      | Listar usuarios       | -                            |
| `POST` | `/users`      | Crear un usuario      | `nombre`, `Email`, `Bio`     |
| `PUT`  | `/users/:id`  | Actualizar un usuario | `nombre`, `Email`, `Bio`     |
| `DELETE`| `/users/:id` | Eliminar un usuario   | -                            |

**Modelo de Usuario:**
```json
{
  "id": "uuid",
  "nombre": "String",
  "Email": "String",
  "Bio": "String | null"
}
```
