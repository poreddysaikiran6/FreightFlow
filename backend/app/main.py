from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import models
from .database import engine
from .routers import shipments

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Freight & Logistics Tracking API",
    description="RESTful API for tracking simulated freight shipments.",
    version="1.0.0"
)

# CORS configuration for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(shipments.router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Freight & Logistics Tracking API. Visit /docs for API documentation."}
