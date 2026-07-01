from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from .. import crud, schemas
from ..database import get_db

router = APIRouter(
    prefix="/shipments",
    tags=["shipments"],
    responses={404: {"description": "Not found"}},
)

@router.post("/", response_model=schemas.Shipment, status_code=status.HTTP_201_CREATED)
def create_shipment(shipment: schemas.ShipmentCreate, db: Session = Depends(get_db)):
    db_shipment = crud.get_shipment_by_tracking_number(db, tracking_number=shipment.tracking_number)
    if db_shipment:
        raise HTTPException(status_code=400, detail="Tracking number already registered")
    return crud.create_shipment(db=db, shipment=shipment)

@router.get("/", response_model=List[schemas.Shipment])
def read_shipments(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    shipments = crud.get_shipments(db, skip=skip, limit=limit)
    return shipments

@router.get("/{shipment_id}", response_model=schemas.Shipment)
def read_shipment(shipment_id: int, db: Session = Depends(get_db)):
    db_shipment = crud.get_shipment(db, shipment_id=shipment_id)
    if db_shipment is None:
        raise HTTPException(status_code=404, detail="Shipment not found")
    return db_shipment

@router.get("/track/{tracking_number}", response_model=schemas.Shipment)
def track_shipment(tracking_number: str, db: Session = Depends(get_db)):
    db_shipment = crud.get_shipment_by_tracking_number(db, tracking_number=tracking_number)
    if db_shipment is None:
        raise HTTPException(status_code=404, detail="Shipment not found")
    return db_shipment

@router.put("/{shipment_id}/status", response_model=schemas.Shipment)
def update_status(shipment_id: int, status_update: schemas.ShipmentStatusUpdate, db: Session = Depends(get_db)):
    db_shipment = crud.update_shipment_status(db, shipment_id, status_update)
    if db_shipment is None:
        raise HTTPException(status_code=404, detail="Shipment not found")
    return db_shipment
