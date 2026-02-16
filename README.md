# TASK MANAGER API

Sebuah API untuk management tasks dengan autentikasi JWT. Project ini adalah project kedua dan bagian dari pembelajaran ulang saya.

## FITUR

- Data tersimpan dalam file JSON
- Registrasi dan Login user
- Authentication dengan JWT
- CRUD Tasks (create, read, update, delete)
- Filter tasks berdasarkan status completed
- Sort dan Order tasks berdasarkan tanggal dibuat

## TEKNOLOGI

- Node.js
- Express
- bcryptjs
- JWT (jsonwebtoken)
- dotenv
- uuid
- express-validator

## STRUKTUR FOLDER

```
task-manager-api
├── config
│   └── index.js
├── controllers
│   ├── auth.controller.js
│   ├── tasks.controller.js
│   └── user.controller.js
├── data
│   ├── tasks.json
│   └── users.json
├── middleware
│   ├── auth.middleware.js
│   └── validation.middleware.js
├── routes
│   ├── auth.routes.js
│   ├── task.routes.js
│   └── user.routes.js
├── utils
│   └── fs.js
├── validations
│   ├── auth.validation.js
│   └── task.validation.js
├── .env
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── pnpm-lock.yaml
└── server.js
```

## INSTALASI & SETUP

1. Clone repository

```bash
git clone https://github.com/heavenly-void/task-manager-api.git
cd task-manager-api
```

1. Install dependencies

```bash
pnpm install
```

1. Buat file .env

```env
PORT=3000
JWT_SECRET=secret_key_kamu
```

1. Jalankan server

```bash
# Development dengan nodemon
npm run dev

# Production
npm start
```

Server akan berjalan di http://localhost:3000

## ENDPOINT API

### Autentikasi

Register User Baru

- URL: POST /register
- Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

-  Response Sukses (201):

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

Login

- URL: POST /login
- Body:

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

- Response Sukses (200):

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### User (Protected)

Get Profile

- URL: GET /user/profile
- Headers: Authorization: Bearer <token>
- Response (200):

```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Tasks (Semua endpoint memerlukan token)

Buat Task Baru

- URL: POST /tasks
- Headers: Authorization: Bearer <token>
- Body:

```json
{
  "title": "Belajar Node.js",
  "description": "Selesaikan tutorial Express"
}
```

· Response (201):

```json
{
  "id": "uuid",
  "title": "Belajar Node.js",
  "description": "Selesaikan tutorial Express",
  "completed": false,
  "userId": "uuid-123",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

Get Semua Tasks

- URL: GET /tasks
- Headers: Authorization: Bearer <token>
- Query Parameters (opsional):
  - completed=true - Filter task yang sudah selesai
  - completed=false - Filter task yang belum selesai
  - sortBy=createdAt&order=desc - Sorting (default: createdAt desc)
  - sortBy=createdAt&order=asc - Sorting ascending
  - Response (200):

```json
[
  {
    "id": "uuid",
    "title": "Belajar Node.js",
    "description": "Selesaikan tutorial Express",
    "completed": false,
    "userId": "uuid-123",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

Get Task By ID

- URL: GET /tasks/:id
- Headers: Authorization: Bearer <token>
- Response (200):

```json
{
  "id": "uuid",
  "title": "Belajar Node.js",
  "description": "Selesaikan tutorial Express",
  "completed": false,
  "userId": "uuid-123",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

Update Task

- URL: PUT /tasks/:id
- Headers: Authorization: Bearer <token>
- Body (semua field opsional):

```json
{
  "title": "Belajar Express JS",
  "description": "Buat REST API",
  "completed": true
}
```

- Response (200):

```json
{
  "id": "uuid",
  "title": "Belajar Express JS",
  "description": "Buat REST API",
  "completed": true,
  "userId": "uuid-123",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

Hapus Task

- URL: DELETE /tasks/:id
- Headers: Authorization: Bearer <token>
- Response: 200 

