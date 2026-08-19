# SmartWard – Backend API (MySQL & Prisma ORM)

Smart Waste Collection & Segregation Compliance System — Backend Foundation

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js with TypeScript
- **Database**: MySQL (localhost:3306)
- **ORM**: Prisma ORM
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs
- **Environment & Config**: dotenv, cors

---

## 🗄️ Database Architecture (MySQL — `smartward_db`)

### Models & Schema:

1. **`Ward` (`wards` table)**
   - `id`: String (Primary Key, CUID)
   - `wardNumber`: Int (Unique)
   - `name`: String
   - `description`: Text (Optional)
   - `createdAt`: DateTime
   - `updatedAt`: DateTime
   - **Relationships**: One-to-many with `User`

2. **`User` (`users` table)**
   - `id`: String (Primary Key, CUID)
   - `name`: String
   - `email`: String (Unique)
   - `password`: String (Bcrypt Hash)
   - `phone`: String (Optional)
   - `role`: Enum (`CITIZEN`, `COLLECTOR`, `WARD_MEMBER`, `ADMIN`)
   - `wardId`: String (Foreign Key -> `Ward.id`, nullable for `ADMIN`)
   - `createdAt`: DateTime
   - `updatedAt`: DateTime
   - **Relationships**: Belongs to `Ward` (Optional for ADMIN)

---

## 🚀 Quick Start Guide

### 1. Configure Environment
Create `backend/.env` (already created):
```env
DATABASE_URL="mysql://root:root@localhost:3306/smartward_db"
JWT_SECRET="smartward_super_secret_jwt_key_2026"
PORT=5000
FRONTEND_URL="http://localhost:5173"
```

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Generate Prisma Client & Run Migrations
```bash
# Generate Prisma Client
npx prisma generate

# Run Migration against MySQL
npx prisma migrate dev --name init
# Or push schema directly:
npx prisma db push
```

### 4. Seed Database with Realistic Demo Data
```bash
npx prisma db seed
```

### 5. Start Development Server
```bash
npm run dev
```
The server will start at `http://localhost:5000`.

---

## 🔑 Demo Credentials (Seeded in MySQL)

| Role | Email | Password | Access Scope |
|------|-------|----------|--------------|
| **Admin** | `admin@smartward.gov.in` | `Admin@2026` | Municipality-wide (All Wards) |
| **Ward Member** | `wardmember@smartward.gov.in` | `WardMember@2026` | Ward 1 (Anita Sharma) |
| **Collector** | `collector@smartward.gov.in` | `Collector@2026` | Ward 1 (Suresh V.) |
| **Citizen** | `citizen@smartward.gov.in` | `Citizen@2026` | Ward 1 (Dheeraj Kumar) |

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` — Register a new Citizen/Collector/Ward Member/Admin
- `POST /api/auth/login` — Login and receive JWT token + user object
- `GET /api/auth/me` — Get current logged-in user profile (Requires `Authorization: Bearer <token>`)

### Wards
- `GET /api/wards` — List all 5 wards
- `GET /api/wards/:id` — Get single ward details
- `POST /api/wards` — Create new ward (Admin only)

### Users
- `GET /api/users` — List users with optional `?role=...` or `?wardId=...` filter (Admin & Ward Member only)
- `GET /api/users/:id` — Get single user profile

### System
- `GET /api/health` — Health check verifying live MySQL connection status
- `GET /` — API root directory
