import datetime
from .database import SessionLocal, engine
from . import models, crud, schemas
import uuid

def generate_mock_data():
    models.Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if we already have data
    if db.query(models.Shipment).first():
        print("Database already contains data. Skipping seed.")
        db.close()
        return

    print("Seeding database with mock shipments...")
    
    mock_shipments = [
        {
            "tracking_number": f"TRK-{uuid.uuid4().hex[:8].upper()}",
            "origin": "Los Angeles, CA",
            "destination": "New York, NY",
            "estimated_delivery": datetime.datetime.utcnow() + datetime.timedelta(days=3),
            "status": models.ShipmentStatus.IN_TRANSIT
        },
        {
            "tracking_number": f"TRK-{uuid.uuid4().hex[:8].upper()}",
            "origin": "Chicago, IL",
            "destination": "Austin, TX",
            "estimated_delivery": datetime.datetime.utcnow() + datetime.timedelta(days=1),
            "status": models.ShipmentStatus.DELAYED
        },
        {
            "tracking_number": f"TRK-{uuid.uuid4().hex[:8].upper()}",
            "origin": "Miami, FL",
            "destination": "Seattle, WA",
            "estimated_delivery": datetime.datetime.utcnow() - datetime.timedelta(days=1),
            "status": models.ShipmentStatus.DELIVERED
        },
        {
            "tracking_number": f"TRK-{uuid.uuid4().hex[:8].upper()}",
            "origin": "Denver, CO",
            "destination": "Boston, MA",
            "estimated_delivery": datetime.datetime.utcnow() + datetime.timedelta(days=5),
            "status": models.ShipmentStatus.PENDING
        }
    ]

    for s_data in mock_shipments:
        shipment = models.Shipment(
            tracking_number=s_data["tracking_number"],
            origin=s_data["origin"],
            destination=s_data["destination"],
            estimated_delivery=s_data["estimated_delivery"],
            status=s_data["status"]
        )
        db.add(shipment)
        db.commit()
        db.refresh(shipment)
        
        # Add a couple of events
        event1 = models.TrackingEvent(
            shipment_id=shipment.id,
            status=models.ShipmentStatus.PENDING,
            location=s_data["origin"],
            notes="Order processed at origin."
        )
        db.add(event1)
        
        if s_data["status"] != models.ShipmentStatus.PENDING:
            event2 = models.TrackingEvent(
                shipment_id=shipment.id,
                status=s_data["status"],
                location="Transit Hub - Midwest",
                notes="Package has reached intermediate facility."
            )
            db.add(event2)
        
        db.commit()

    print("Seed completed successfully.")
    db.close()

if __name__ == "__main__":
    generate_mock_data()
