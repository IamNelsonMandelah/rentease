# RentEase

A web-based lease management platform addressing SDG 11 (Sustainable Cities and Communities) —
formalizing rental/lease processes between landlords and tenants with transparent listings,
lease applications, and rent payment tracking.

## Stack
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS — `/client`
- **Backend:** Node.js, Express, Sequelize (MySQL) — `/server`
- **Auth:** JWT-based, bcrypt password hashing, role-based access (admin / landlord / tenant)

## Structure
```
rentease/
├── client/   # React frontend
└── server/   # Express REST API
```

## Setup

### Backend
```
cd server
npm install
cp .env.example .env   # fill in your MySQL credentials
npm run seed            # optional: populate sample data
npm run dev
```

### Frontend
```
cd client
npm install
npm run dev
```

## Core features
- Secure registration, login, and password reset (JWT + bcrypt)
- Role-based dashboards: admin, landlord, tenant
- Property listing CRUD (landlord)
- Lease application, approval, rejection, and closure workflow
- Rent payment recording and history
- Admin oversight: user management, property flagging, system stats

## Entity-relationship overview
Users → Properties → Leases → Payments (see submitted ERD/architecture diagrams)
