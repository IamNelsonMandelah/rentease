RentEase
A web-based lease management platform addressing SDG 11 (Sustainable Cities and Communities) — formalizing rental/lease processes between landlords and tenants with transparent listings, lease applications, and rent payment tracking.
Stack
Frontend: React (Vite), React Router, Axios, Tailwind CSS — /client
Backend: Node.js, Express, Sequelize (MySQL) — /server
Auth: JWT-based, bcrypt password hashing, role-based access (admin / landlord / tenant)
Structure
rentease/

├── client/   # React frontend

└── server/   # Express REST API
Prerequisites
Node.js 18+
MySQL 8+ running locally (or a connection string to one)
npm
Setup
1. Database
Create an empty database before starting the server:

mysql -u root -p -e "CREATE DATABASE rentease;"
2. Backend
cd server

npm install

cp .env.example .env   # fill in your MySQL host/user/password

npm run seed            # optional: creates sample users, properties, leases

npm run dev

Runs on http://localhost:5000. npm run seed drops and recreates all tables — only run it against a fresh/dev database.
3. Frontend
cd client

npm install

npm run dev

Runs on http://localhost:5173.
Demo accounts
After running npm run seed, log in with any of these (password for all: Password123!):

Role
Email
Admin
admin@rentease.test
Landlord
peter@rentease.test
Landlord
alice@rentease.test
Tenant
brian@rentease.test
Tenant
faith@rentease.test


brian already has an active lease with 3 months of payment history. faith has a pending lease application waiting on landlord approval — useful for demoing the approve/reject workflow immediately.
Core features
Secure registration, login, and password reset (JWT + bcrypt)
Role-based dashboards: admin, landlord, tenant
Property listing CRUD (landlord)
Lease application, approval, rejection, and closure workflow
Rent payment recording and history
Admin oversight: user management, property flagging, system stats
Entity-relationship overview
Users → Properties → Leases → Payments (see submitted ERD/architecture diagrams)

