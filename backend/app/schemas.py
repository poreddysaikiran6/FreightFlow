from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from .models import ShipmentStatus

# --- Tracking Event Schemas ---
class TrackingEventBase(BaseModel):
    status: ShipmentStatus
    location: str
    notes: Optional[str] = None

class TrackingEventCreate(TrackingEventBase):
    pass

class TrackingEvent(TrackingEventBase):
    id: int
    shipment_id: int
    timestamp: datetime

    class Config:
        from_attributes = True

# --- Shipment Schemas ---
class ShipmentBase(BaseModel):
    tracking_number: str
    origin: str
    destination: str
    estimated_delivery: Optional[datetime] = None

class ShipmentCreate(ShipmentBase):
    pass

class ShipmentStatusUpdate(BaseModel):
    status: ShipmentStatus
    location: str
    notes: Optional[str] = None

class Shipment(ShipmentBase):
    id: int
    status: ShipmentStatus
    created_at: datetime
    events: List[TrackingEvent] = []

    class Config:
        from_attributes = True
