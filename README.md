<<<<<<< HEAD
# e-Disaster Relief Distribution & Coordination System

Production-style MERN web app to coordinate disaster relief requests, inventory, and aid distribution across stakeholders.

## Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + role-based access

## Roles
- `admin`: Manage disasters, inventory, distribution, dashboard
- `citizen`: Submit victim request and track status
- `ngo`: Add/manage inventory contributions
- `volunteer`: Track and update distribution delivery status

## Key Modules
- Auth with JWT and protected APIs
- Disaster CRUD management
- Victim request and priority scoring
- Inventory management
- Distribution assignment and delivery tracking
- Dashboard statistics and category charting

## Priority Logic
Priority score is calculated as:

```text
priority = severity + familySize + vulnerability
```

Victims are sorted by higher score first.

## Project Structure

```text
disaster-relief-system/
├── client/
├── server/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Quick Start

### 1) Install Dependencies

```bash
npm run install-all
```

### 2) Create Environment File
Create `.env` in project root by copying `.env.example` and updating values.

Required values:
- `MONGO_URI`
- `JWT_SECRET`

### 3) Run Dev Servers

```bash
npm run dev
```

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## MongoDB Setup (Atlas)
1. Create MongoDB Atlas cluster.
2. Create database user with password.
3. Allow network IP (temporarily `0.0.0.0/0` for development).
4. Copy connection string and put in `MONGO_URI`.
5. Database name in URI can be `disaster_relief`.

## API Endpoints Summary

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Disasters
- `GET /api/disasters`
- `POST /api/disasters` (admin)
- `PUT /api/disasters/:id` (admin)
- `DELETE /api/disasters/:id` (admin)

### Victims
- `POST /api/victims` (citizen)
- `GET /api/victims` (admin/volunteer/ngo)
- `GET /api/victims/my` (citizen)
- `PATCH /api/victims/:id/status` (admin/volunteer)

### Inventory
- `GET /api/inventory`
- `POST /api/inventory` (admin/ngo)
- `PUT /api/inventory/:id` (admin/ngo)
- `DELETE /api/inventory/:id` (admin)

### Distribution
- `GET /api/distributions` (admin/volunteer)
- `POST /api/distributions` (admin)
- `PATCH /api/distributions/:id/status` (admin/volunteer)
- `GET /api/distributions/stats/dashboard` (admin)

## Security and Production Notes
- Helmet and CORS enabled.
- API rate limiting enabled on `/api`.
- JWT-based protected routes and role guards.
- Keep `.env` out of version control.
- Use a long random JWT secret in production.
- Enable MongoDB backups and TLS.

## Recommended Next Upgrades
- Socket notifications for request status updates.
- Multi-item allocation UI with quantity matrix.
- File upload (proof/ID) using cloud storage.
- Geo map view using Google Maps or Leaflet.
- Add test coverage (Jest + Supertest + React Testing Library).
=======
# disaster-relief-system
>>>>>>> 0f0a7f248dec52b2a481051b177d2deb665a4f4e
