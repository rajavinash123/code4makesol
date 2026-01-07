# Code4Make Backend

Minimal secure Node.js + Express backend using MySQL (Sequelize).

Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install deps:

```bash
npm install
```

3. Run in development:

```bash
npm run dev
```

Security notes
- Uses `helmet`, `express-rate-limit`, `xss-clean`, and input validation.
- Passwords hashed with `bcrypt`.
- JWTs for authentication.
