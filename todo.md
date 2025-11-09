Bite Babe - Toko E-commerce Kokis
MVP Todo List
File Structure (8 files max)
src/pages/Index.tsx - Homepage dengan daftar produk Kokis
src/pages/Admin.tsx - Dashboard admin untuk CRUD produk dan topping
src/components/ProductCard.tsx - Card komponen untuk menampilkan produk
src/components/CheckoutModal.tsx - Modal untuk quick checkout
src/components/AdminProductForm.tsx - Form untuk tambah/edit produk
src/lib/storage.ts - LocalStorage management untuk data produk, topping, dan pesanan
src/lib/whatsapp.ts - Helper untuk integrasi WhatsApp
index.html - Update title dan meta tags
Features Implementation
[x] Copy logo ke public folder
[ ] Setup data structure di localStorage
[ ] Homepage dengan grid produk Kokis (tema pink)
[ ] Product card dengan foto, nama, harga, stok
[ ] Modal checkout dengan pilihan topping
[ ] Quick checkout form (nama, alamat, WhatsApp)
[ ] Admin dashboard dengan CRUD produk
[ ] Admin CRUD topping
[ ] Upload gambar produk (convert to base64)
[ ] Pencatatan pesanan
[ ] Pengaturan WhatsApp admin
[ ] Integrasi notifikasi WhatsApp
Tech Stack
React + TypeScript
Shadcn-ui components
Tailwind CSS (Pink theme)
LocalStorage untuk database
WhatsApp API untuk notifikasi
Design Notes
Dominan warna Pink (#FFC0CB, #FF69B4)
Card produk besar dengan foto berkualitas
UI “Appetizing” dan user-friendly
Tanpa fitur login/registrasi