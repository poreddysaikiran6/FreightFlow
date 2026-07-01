from sqlalchemy.orm import Session
from . import models, schemas
import datetime

def get_shipment(db: Session, shipment_id: int):
    return db.query(models.Shipment).filter(models.Shipment.id == shipment_id).first()

def get_shipment_by_tracking_number(db: Session, tracking_number: str):
    return db.query(models.Shipment).filter(models.Shipment.tracking_number == tracking_number).first()

def get_shipments(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Shipment).offset(skip).limit(limit).all()

def create_shipment(db: Session, shipment: schemas.ShipmentCreate):
    db_shipment = models.Shipment(
        tracking_number=shipment.tracking_number,
        origin=shipment.origin,
        destination=shipment.destination,
        estimated_delivery=shipment.estimated_delivery,
        status=models.ShipmentStatus.PENDING
    )
    db.add(db_shipment)
    db.commit()
    db.refresh(db_shipment)
    
    # Create an initial tracking event
    initial_event = models.TrackingEvent(
        shipment_id=db_shipment.id,
        status=models.ShipmentStatus.PENDING,
        location=shipment.origin,
        notes="Shipment created and pending processing."
    )
    db.add(initial_event)
    db.commit()
    db.refresh(db_shipment)
    return db_shipment

def update_shipment_status(db: Session, shipment_id: int, update_data: schemas.ShipmentStatusUpdate):
    db_shipment = get_shipment(db, shipment_id)
    if not db_shipment:
        return None
        
    db_shipment.status = update_data.status
    db.add(db_shipment)
    
    new_event = models.TrackingEvent(
        shipment_id=shipment_id,
        status=update_data.status,
        location=update_data.location,
        notes=update_data.notes
    )
    db.add(new_event)
    db.commit()
    db.refresh(db_shipment)
    return db_shipment
