# MediFindr

MediFindr is a MERN stack Final Year Project (FYP) initialized with a clean, modular frontend and backend foundation.

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Hot Toast
- JavaScript (ES6+)

### Backend
- Node.js
- Express.js
- MongoDB Atlas & Mongoose
- JavaScript (ES6+ Modules)
- dotenv, cors, cookie-parser, bcryptjs, jsonwebtoken, nodemon

## Installation

Install dependencies for both the frontend and backend:

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

## Environment Variable Setup

Create `.env` files from the provided `.env.example` templates before running the servers with live credentials.

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:8000/api/v1
```

### Backend (`backend/.env`)
```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
CORS_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=your_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
```

## Running the Application

Start the frontend and backend development servers in separate terminals:

### Start Backend
```bash
cd backend
npm run dev
```

Health-check endpoint: `GET http://localhost:8000/api/v1/healthcheck`

### Start Frontend
```bash
cd frontend
npm run dev
```
