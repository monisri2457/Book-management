# Book Management MERN App

Simple MERN stack Book Management application with:

- User registration and login
- JWT authentication
- Book create, read, update, and delete
- React frontend with protected dashboard

## Folder Structure

```text
lab1/
  .gitignore
  package.json
  README.md
  client/
    .env.example
    index.html
    package.json
    vite.config.js
    src/
      App.jsx
      index.css
      main.jsx
      api/
        axios.js
      components/
        BookForm.jsx
        BookList.jsx
        ProtectedRoute.jsx
      pages/
        Dashboard.jsx
        Login.jsx
        Register.jsx
  server/
    .env.example
    package.json
    server.js
    config/
      db.js
    controllers/
      authController.js
      bookController.js
    middleware/
      authMiddleware.js
    models/
      Book.js
      User.js
    routes/
      authRoutes.js
      bookRoutes.js
```

## Run the Project

1. Install dependencies:

```bash
npm run install-all
```

2. Create your backend environment file:

```bash
copy server\\.env.example server\\.env
```

3. Update `server/.env` with your MongoDB connection string and JWT secret.

4. Start both frontend and backend:

```bash
npm run dev
```

## Default URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Books

- `GET /api/books`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`
