## Health & Wellness & Preventive Care Portal (MERN)

A production-ready MERN stack example for a Healthcare Wellness & Preventive Care Portal with **patient** and **provider** roles.

### 1. Stack

- **Frontend**: React + Vite, React Router, Axios
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcrypt, role-based access

---

### 2. Project Structure

- **backend/**
  - `server.js` – Express app entry
  - `config/db.js` – MongoDB connection
  - `models/` – `User`, `Goal`, `Activity`, `HealthInfo`
  - `routes/` – `authRoutes`, `patientRoutes`, `providerRoutes`, `publicRoutes`
  - `middleware/` – `authMiddleware` (JWT + roles)
- **frontend/**
  - Vite React app
  - `src/contexts/AuthContext.jsx`
  - `src/api/axios.js`
  - `src/pages/` – Login, Register, PatientDashboard, ProviderDashboard, ProfilePage, PublicInfoPage
  - `src/components/` – Navbar, PrivateRoute
  - `src/styles.css` – simple card UI

---

### 3. Backend Setup

1. Open a terminal in `backend`:

```bash
cd backend
npm install
```

2. Create a `.env` file in `backend` (same folder as `server.js`):

```bash
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=health_wellness_portal
JWT_SECRET=supersecret_jwt_key_change_me
PORT=5000
```

3. Run the backend (development with nodemon):

```bash
npm run dev
```

The API will be available at `http://localhost:5000/api`.

---

### 4. Frontend Setup

1. Open a terminal in `frontend`:

```bash
cd frontend
npm install
```

2. Start the Vite dev server:

```bash
npm run dev
```

Vite runs on `http://localhost:5173` by default and proxies `/api` to `http://localhost:5000` (configured in `vite.config.js`).

---

### 5. Key Features

- **Auth**
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - JWT stored client-side and attached via Axios interceptor.

- **Patient**
  - `GET /api/patient/dashboard` – latest goal, reminder, tip of the day
  - `POST /api/patient/goals` – create/update today’s goals
  - `GET /api/patient/profile`
  - `PUT /api/patient/profile`

- **Provider**
  - `GET /api/provider/patients` – list patients & compliance (steps ≥ 6000)
  - `GET /api/provider/patient/:id` – last 7 days of data

- **Public**
  - `GET /api/public/health-info` – static JSON (COVID-19, Flu, Mental Health)

---

### 6. Frontend Pages

- **Login** – email/password, redirects based on role.
- **Register** – includes consent checkbox & role selection (patient/provider).
- **Patient Dashboard** – CRUD for today’s goals (steps, water, sleep, active minutes), reminder, and tip of the day.
- **Provider Dashboard** – list of patients with compliance badges and last 7 days table per patient.
- **Profile** – update name, allergies, medications.
- **Public Information** – 3 health info cards from the public API.

---

### 7. Auth & Routing

- `AuthContext` manages user + token, persisted in `localStorage`.
- `PrivateRoute` guards routes by authentication and role.
- Axios instance attaches JWT token automatically via interceptor.

---

### 8. Running Locally

1. Start MongoDB locally (e.g., `mongod` or Docker).
2. In `backend/`: `npm install && npm run dev`.
3. In `frontend/`: `npm install && npm run dev`.
4. Visit `http://localhost:5173` in your browser.

You can now register **patient** and **provider** accounts, log in, and exercise the full workflow.


