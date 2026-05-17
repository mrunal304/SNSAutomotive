# SNS Automotive CRM

A modern automobile service center CRM built with React + Tailwind CSS (frontend) and FastAPI (backend).

## Project Structure

```
sns-automotive/
├── frontend/          # React + Vite + Tailwind CSS
│   └── src/
│       ├── components/    # Reusable UI components
│       ├── layout/        # Sidebar, Navbar, Layout wrapper
│       ├── pages/         # All page components
│       └── services/      # Axios API service layer
├── backend/           # Python FastAPI
│   ├── main.py        # App entry point
│   └── app/
│       ├── routers/   # API route handlers
│       ├── schemas/   # Pydantic models
│       └── services/  # Mock data (replace with DB)
└── README.md
```

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev        # Runs on port 5000
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host localhost --port 8000 --reload
```

## API Endpoints

- `GET /dashboard/stats` — Dashboard statistics
- `GET /customers` — Customer list
- `GET /invoices` — Invoice list
- `GET /appointments` — Appointments
- `GET /technicians` — Technicians
- `GET /jobcards` — Job cards

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios, Lucide React
- **Backend:** FastAPI, Pydantic v2, Uvicorn
- **Database:** Mock data (ready for MySQL integration)
