## Cara menjalankan
1. Clone repo
2. `npm install`
3. Copy `.env.example` -> `.env` dan ubah jika perlu
4. `npm run start` (atau `npm run start:dev` jika memakai nodemon)
5. Buka http://localhost:3000


## Fitur
- Minimal 3 route (/, /about, /contact)
- API routes: GET /api/products, GET /api/orders, POST /api/orders
- Form sederhana di `public/form.html` yang mengirimkan order sebagai JSON
- Menggunakan express.Router untuk modular routing
- Contoh fungsi JS (`processOrder`) memakai arrow function dan array methods
