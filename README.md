# NestJS Modul 9 – Struktur MVC

Backend CRUD tasks menggunakan NestJS, DTO, dependency injection, validasi, dan exception filter. Data disimpan sementara di memori.

## Cara menjalankan
```bash
npm install
npm run start:dev
```
Buka http://localhost:3001.

## Endpoint
- GET /tasks
- GET /tasks/:id
- POST /tasks
- PATCH /tasks/:id
- DELETE /tasks/:id

Contoh body POST (JSON):
```json
{"title":"Belajar NestJS","description":"Praktikum modul 9","dueDate":"2026-12-30","priority":"high","done":false}
```
