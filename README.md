| Method | Endpoint            | Deskripsi                            | Status    |
| ------ | ------------------- | ------------------------------------ | --------- |
| GET    | `/api/products`     | Ambil semua produk                   | 200       |
| GET    | `/api/products/:id` | Ambil produk berdasarkan ID          | 200 / 404 |
| POST   | `/api/products`     | Tambah produk baru                   | 201 / 400 |
| PUT    | `/api/products/:id` | Update produk (replace seluruh data) | 200 / 404 |
| PATCH  | `/api/products/:id` | Update sebagian data produk          | 200 / 404 |
| DELETE | `/api/products/:id` | Hapus produk                         | 200 / 404 |
| GET    | `/api/health`       | Cek status API                       | 200       |

| Prinsip                           | Implementasi                                                            |
| --------------------------------- | ----------------------------------------------------------------------- |
| **1. Client-Server Architecture** | Sudah: server dan client dipisahkan dengan jelas.                       |
| **2. Stateless**                  | Sudah: setiap request berdiri sendiri, tanpa menyimpan state di server. |
| **3. Cacheable**                  | Belum diterapkan secara eksplisit (bisa ditambah header caching nanti). |
| **4. Layered System**             | Sudah: ada middleware, routes, dan controller logic terpisah.           |
| **5. Uniform Interface**          | Sudah: struktur endpoint konsisten dan mudah dipahami.                  |
| **6. Code on Demand (optional)**  | Tidak diterapkan (karena bukan API dinamis dengan script).              |
| **7. Proper use of HTTP methods** | Sudah: menggunakan GET, POST, PUT, PATCH, DELETE sesuai fungsinya.      |

Apa kesulitan yang ditemui?

Beberapa tantangan saat mengembangkan API ini:

Menangani error dan validasi input dengan rapi menggunakan middleware.

Memahami perbedaan antara PUT dan PATCH.

Menyusun struktur folder agar modular dan mudah dikembangkan.

Memastikan format response API konsisten (success, message, data).