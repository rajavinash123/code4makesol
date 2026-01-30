**Code4Make — Architecture & Setup**

- Backend: Node.js + Express + Sequelize (MySQL). Entry: `backend/server.js`.
  - Config: `backend/config/db.js`, `backend/config/jwt.js`
  - Models: `backend/models` (User, Product, Blog, Order)
  - Controllers: `backend/controllers` (auth, product, blog, order, user)
  - Routes: `backend/routes`
  - SQL schema + seed: `backend/sql/schema.sql`

- Frontend: React (Vite) + Tailwind. Entry: `frontend/index.html` and `frontend/src/main.jsx`.
  - Auth context: `frontend/src/auth/AuthProvider.jsx`
  - Admin UI: `frontend/src/page/admin` (AdminLayout, AdminDashboard, AdminProducts, AdminBlogs)
  - API helper: `frontend/src/api.js`

Quick start
1. Create a MySQL database `code4make_db` and run `backend/sql/schema.sql` (edit admin password hash placeholder).
2. Create `.env` in `backend` with DB credentials and `JWT_SECRET`.
3. Install and run backend:
   - cd backend
   - npm install
   - npm start
4. Run frontend:
   - cd frontend
   - npm install
   - npm run dev

Notes
- The SQL script contains a placeholder bcrypt hash for the admin password. Replace with a real hash (e.g., generated with bcrypt) before use, or create admin via the signup API and update role to `admin` in DB.
- Admin routes are under `/admin/*` and protected by role-checking.
