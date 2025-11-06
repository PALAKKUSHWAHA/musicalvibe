# musicalvibe - server

This is a minimal Express + MongoDB server for MusicalVibe with user auth (register/login).

Quick start

1. Install dependencies

```bash
cd server
npm install
```

2. Create a `.env` file based on `.env.example` and set `MONGO_URI` and `JWT_SECRET`.

3. Run the server

```bash
# development (requires nodemon)
npm run dev

# or
npm start
```

Endpoints

- POST /api/auth/register  { name, email, password }
- POST /api/auth/login     { email, password }

Response includes a JWT token and basic user info.

Notes

- Passwords are hashed using bcrypt.
- JWT secret should be a long random string in production.
