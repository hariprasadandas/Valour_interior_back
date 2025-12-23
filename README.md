# Backend - Separate Node.js Express Server

This folder contains the complete backend for the Valour Interior project.

## Folder Structure

```
backend/
├── index.js              # Express app entrypoint (MongoDB connection, route mounting)
├── db.js                 # Database connection helper (deprecated, logic moved to index.js)
├── models/
│   ├── admin.js          # Admin schema and model
│   └── quote.js          # Quote schema and model
├── routes/
│   ├── auth.js           # POST /api/auth/login
│   └── quotes.js         # All quote endpoints (/api/quotes/*)
├── package.json          # Dependencies and scripts
├── .env.example          # Example environment variables
└── README.md             # This file
```

## Quick Start

### 1. Install Dependencies

```powershell
cd backend
npm install
```

### 2. Set Environment Variables

Create `.env` file in the `backend` folder or copy from `.env.example`:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and add your MongoDB connection string:

```
MONGODB_URI="mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority"
SERVER_PORT=5000
```

### 3. Start the Backend

**Development mode** (with nodemon hot reload):
```powershell
npm run dev
```

**Production mode**:
```powershell
npm start
```

The server will listen on `SERVER_PORT` (default: `5000`).

You should see:
```
[backend] ✅ Successfully connected to MongoDB Atlas
[backend] Listening on http://localhost:5000
```

## API Endpoints

### Authentication
- `POST /api/auth/login` — Admin login with name and password

### Quotations
- `GET /api/quotes` — List all quotations
- `POST /api/quotes` — Create a new quotation
- `GET /api/quotes/:id` — Get a single quotation
- `PUT /api/quotes/:id` — Update a quotation
- `DELETE /api/quotes/:id` — Delete a quotation
- `PATCH /api/quotes/:id/status` — Update quotation status
- `GET /api/quotes/items?type=categories&search=...` — Get unique categories or descriptions

## Running with Frontend

1. Start the backend (this folder):
   ```powershell
   npm run dev
   ```

2. In a new terminal, start the frontend from the project root:
   ```powershell
   npm run dev
   ```

Ensure your frontend's `.env.local` has:
```
VITE_API_URL=http://localhost:5000
```

## Deployment Notes

- This is a self-contained Node.js Express backend suitable for VPS, Docker, Heroku, or any Node.js hosting.
- For Vercel serverless, keep using the `api/` directory structure instead.
- Ensure `MONGODB_URI` and `SERVER_PORT` are set in your hosting environment.
- Admin passwords are stored as plain text in the database (for demo purposes). In production, hash passwords with bcrypt before storing.

## Troubleshooting

**Port already in use:**
```powershell
# Find process using port 5000
netstat -ano | Select-String ":5000"
# Kill it (replace 12345 with PID)
taskkill /PID 12345 /F
```

**MongoDB connection error:**
- Check that `MONGODB_URI` is correct.
- Ensure your IP is whitelisted in MongoDB Atlas (Network Access → IP Access List).
- Verify the cluster is running.

**Module not found errors:**
- Run `npm install` inside the `backend` folder.
- Ensure `node_modules` directory exists.
