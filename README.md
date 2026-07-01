# Freight & Logistics Tracking Dashboard

A full-stack logistics tracking application designed for real-time freight monitoring.

## Stack
- **Backend**: Python, FastAPI, SQLAlchemy, PostgreSQL
- **Frontend**: React, Vite, Vanilla CSS (Premium Glassmorphism Aesthetic)

## Running the Application

### 1. Database Setup
Ensure Docker is installed and running, then start the PostgreSQL container:
```bash
docker-compose up -d
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python -m app.seed  # Optional: Seed the database with mock data
uvicorn app.main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
