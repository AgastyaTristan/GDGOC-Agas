# AI Prompt Documentation & Workflow

Dokumen ini berisi catatan iterasi penggunaan AI (v0.dev dan Cursor) dalam membangun dan mengintegrasikan komponen `ProjectsCarousel` ke dalam aplikasi portofolio.

---

## 1. UI Generation dengan v0.dev

**Tujuan:** Menghasilkan komponen *carousel* untuk bagian "Projects" yang sesuai dengan tema warna dan desain dari repositori yang sudah ada.

### Prompt v0.dev:
> "buatkan saya component carousel untuk section project untuk sesuai dengan git ini github.com/AgastyaTristan/GDGOC-module-2.git ganti section yang sudah ada menjadi carousel"

### Hasil & Analisis Keluaran v0.dev:
v0.dev berhasil membuat komponen `ProjectsCarousel` yang menggantikan *list* vertikal sebelumnya. Fitur utama yang dihasilkan oleh AI meliputi:
*   **Layout:** *3-card peek layout* di desktop (kartu tengah aktif dengan efek *glow* biru, kartu samping lebih kecil) dan *single card* responsif di *mobile*.
*   **Interaktivitas:** Mendukung *swipe/drag* untuk navigasi sentuhan.
*   **Automasi:** *Auto-play* setiap 4 detik yang berhenti saat ada interaksi *user*.
*   **Indikator:** Terdapat *dot indicators*, *progress bar*, dan penghitung (*counter* `01 / 07`).
*   **Kesesuaian Tema:** Mengadopsi *dark blue theme* sesuai repositori asal (`#0f1729`, `#1a2744`, `#3b82f6`).

---

## 2. Refactoring & Perbaikan TypeScript dengan Cursor AI

**Tujuan:** Memperbaiki *error* TypeScript pada kode hasil *generate* v0.dev dan mengintegrasikannya dengan tipe data yang sudah didefinisikan secara global di proyek.

### Prompt Cursor AI:
> "Fix TypeScript errors based on my existing Project data types"

### Modifikasi Kode oleh Cursor (Before/After):
Cursor mendeteksi adanya duplikasi deklarasi *interface* dan potensi masalah pada akses indeks *array* (*unchecked indexed access*).

**Perubahan 1: Mengganti Interface Lokal dengan Interface Global**
Kode v0.dev awalnya membuat `interface Project` sendiri. Cursor menghapusnya dan mengimpor tipe yang sudah ada.

```typescript
// ❌ SEBELUM (Dihapus oleh Cursor)
- interface Project {
-   id: number;
-   title: string;
-   description: string;
-   techStack: string[];
-   liveUrl?: string;
    ...
- }

// ✅ SESUDAH (Ditambahkan oleh Cursor)
+ import type { Project } from '../interfaces';