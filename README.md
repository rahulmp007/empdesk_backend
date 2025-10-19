# 🧩 Node.js Employee Management Backend

This is the backend service for the **Employee Management App**, built using **Node.js** and **Express**. It provides RESTful APIs for fetching and managing employee data. The service connects to a **MongoDB** database and includes environment-based configuration, data seeding, and CORS support. Employees who have been part of the organization for more than five years **and are active** can be flagged on the frontend.

---

## ⚙️ Project Overview

The backend exposes APIs under the base route `/api/v1/employee/` that allow clients (Flutter) to fetch employee data. The system uses **Mongoose** for MongoDB object modeling and supports optional data seeding on startup to simplify testing and development.

---

## 🚀 Setup Instructions

### 1. Install Dependencies

Open your terminal, navigate to the backend folder, and install all required dependencies:

```bash
cd backend
npm install
```

### 2. Setup Environment Variables

Create a `.env` file based on the provided `.env.example`:

```bash
cp .env.example .env
```

Then, fill in the actual values:

* `PORT` → Port where the server runs (e.g., `4000`)
* `MONGODB_URI` → MongoDB connection string (e.g., `mongodb://localhost:27017/empdesk`)
* `CORS_ORIGIN` → Allowed frontend URLs (e.g., `http://localhost:3000,http://10.0.2.2:4000`)
* `SEED_ON_START` → `true` to seed sample employee data on server start

**Note:** Never commit your `.env` file to GitHub. Only `.env.example` should be shared.

### 3. Start MongoDB

Ensure MongoDB is running locally. You can start it using:

```bash
mongod
```

### 4. Start the Server

Run the backend server in development mode:

```bash
npm start
```

The script `"start": "nodemon index.js"` ensures the server automatically reloads on code changes.

