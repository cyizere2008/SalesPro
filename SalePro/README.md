# SalesPro Ltd – Sales Record Management System (SRMS)

Full-stack web application (React + Vite + Tailwind frontend, Node.js + Express + MongoDB backend) for SalesPro Ltd, Huye District, Rwanda.

## Folder Structure
```
Mugisha_Jean_National_Practical_Exam_2026/
├── backend-project/      Node.js + Express + Mongoose API
├── frontend-project/     React + Vite + Tailwind UI
├── ERD.md                Entity Relationship Diagram (text + mermaid)
└── README.md
```

## Entities (ERD)
- **Customer** (customerNumber [PK], firstName, lastName, telephone, address)
- **Product**  (productCode [PK], productName, quantitySold, unitPrice)
- **Sale**     (invoiceNumber [PK], salesDate, paymentMethod, totalAmountPaid,
                customer [FK → Customer], product [FK → Product], quantity)

Cardinality:
- One Customer → Many Sales (1..N)
- One Product  → Many Sales (1..N)

## 1) Backend – setup & run
Requires **Node.js ≥ 18** and **MongoDB** running locally (or a MongoDB Atlas URI).

```bash
cd backend-project
cp .env.example .env       # adjust MONGO_URI / JWT_SECRET if needed
npm install
npm run dev                # or: npm start
# API will be on http://localhost:5000
```

Create the user account (one time):
```bash
curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"admin123"}'
```
(Or just use the **Register** link on the login page in the UI.)

### API endpoints
| Method | Endpoint                         | Description                          |
|--------|----------------------------------|--------------------------------------|
| POST   | /api/auth/register               | Create user                          |
| POST   | /api/auth/login                  | Login → JWT                          |
| POST   | /api/customers                   | Insert customer                      |
| GET    | /api/customers                   | List customers                       |
| POST   | /api/products                    | Insert product                       |
| GET    | /api/products                    | List products                        |
| POST   | /api/sales                       | Insert sale                          |
| GET    | /api/sales                       | List sales (retrieve)                |
| GET    | /api/sales/:id                   | Retrieve one sale                    |
| PUT    | /api/sales/:id                   | Update sale                          |
| DELETE | /api/sales/:id                   | Delete sale                          |
| GET    | /api/sales/reports/daily         | Daily report                         |
| GET    | /api/sales/reports/weekly        | Weekly report                        |
| GET    | /api/sales/reports/monthly       | Monthly report                       |

All routes except `/api/auth/*` require `Authorization: Bearer <token>`.

## 2) Frontend – setup & run
```bash
cd frontend-project
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
# UI on http://localhost:5173
```

## Features
- ✅ Login / Logout (JWT auth)
- ✅ Customer form (INSERT)
- ✅ Product form (INSERT)
- ✅ Sales form (INSERT, UPDATE, DELETE, RETRIEVE)
- ✅ Daily / Weekly / Monthly sales reports with totals
- ✅ Responsive layout (mobile burger menu, Tailwind CSS)
- ✅ Axios integration with JWT interceptor

## Non-functional requirements
- Responsive UI (mobile + desktop)
- Input validation on both client & server (required fields, min values, enums)
- Secure password hashing (bcrypt) + JWT tokens
- CORS enabled
- Clear separation of concerns (routes / models / middleware / config)
