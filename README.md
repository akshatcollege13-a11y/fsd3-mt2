# Campus Facility Complaint Management System

A complete Full Stack MERN web application that allows college students to submit campus facility complaints and enables administrators to track, search, filter, update, and manage complaint resolutions.

## Technology Stack

- **Frontend:** React.js (Vite), React Router, Fetch API, Lucide Icons, Custom Responsive CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Database Name:** `CampusComplaintDB`
- **Collection Name:** `complaints`

## Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Features

- **Dashboard:** Displays Total, Pending, In Progress, and Resolved complaint statistics, a live category breakdown, and the 5 most recent complaints.
- **Submit Complaint:** Validated form for Student Name, Roll Number, Email, Category (`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`), Location, and Description. Initial status is automatically set to `Pending`.
- **All Complaints:** Responsive table with Roll Number search, Category filter, Status filter, inline status updates, view details link, and delete confirmation modal.
- **Complaint Details:** Full student & complaint view with timestamps, status update panel (`Pending`, `In Progress`, `Resolved`), and delete action.
- **Footer:** Displays project title along with Student Name and Roll Number on all pages (update `STUDENT_NAME` and `STUDENT_ROLL_NUMBER` in `frontend/src/App.jsx`).

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/complaints` | Submit a new complaint (returns `201`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get dashboard counts, category breakdown, and recent complaints |
| `GET` | `/api/health` | Health check endpoint |

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

### 1. Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

(On Windows PowerShell: `Copy-Item .env.example .env`)

Edit `backend/.env` with your MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
DB_NAME=CampusComplaintDB
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
```

Optionally copy `.env.example` to `.env` if your backend runs on a different URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 3. Update Footer Name and Roll Number

Open `frontend/src/App.jsx` and replace the placeholder constants:

```js
const STUDENT_NAME = "Your Name";
const STUDENT_ROLL_NUMBER = "Your Roll Number";
```

## Notes for GitHub Submission

- `node_modules/` and `.env` files are already listed in `.gitignore`.
- Commit `.env.example` files so reviewers know which environment variables to configure.
