# Laporan Praktikum Modul 9 — NestJS Dasar + Struktur MVC

**Nama:** Fatikhah Sukma Arti
**NIM:** 103122400019
**Kelas:** SE 08-01  
**Proyek:** perancangan-pemrograman-be

## 9.2 Setup Proyek NestJS
Proyek menggunakan NestJS dengan entry point `main.ts` dan module utama `app.module.ts`. Server dijalankan dengan `npm run start:dev` pada port 3001 agar dapat diakses oleh frontend.

## 9.3 Module, Controller, dan Service
- TasksModule mendaftarkan controller dan service.
- TasksController menangani endpoint CRUD `/tasks`.
- TasksService mengelola data task di array memori melalui findAll, findOne, create, update, dan remove.
- Task menyimpan id, title, description, dueDate, priority, done, createdAt, dan updatedAt.
- DTO memvalidasi input, sedangkan exception filter menangani respons HTTP exception.
- Dependency injection menghubungkan service dengan controller melalui constructor.

## Pengujian
Jalankan server, lalu uji GET, POST, PATCH, dan DELETE pada endpoint `/tasks`. Ambil screenshot hasil pengujian dan struktur folder setelah dijalankan.

## Kesimpulan
NestJS membantu memisahkan tanggung jawab melalui module, controller, service, entity, dan DTO. ValidationPipe dan exception filter membantu menjaga validasi serta konsistensi respons error. CORS memungkinkan akses dari frontend. Data masih disimpan di memori sehingga hilang saat server dimulai ulang.
