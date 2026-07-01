import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, MapPin, Edit3 } from 'lucide-react';
import UpdateStatusModal from '../components/UpdateStatusModal';
import MapRoute from '../components/MapRoute';

export default function ShipmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isUpdateModalOpen, setUpdateModalOpen] = useState(false);

  const fetchShipment = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/shipments/${id}`);
      setShipment(response.data);
    } catch (error) {
      console.error("Error fetching shipment details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipment();
  }, [id]);

  const handleStatusUpdated = (updatedShipment) => {
    setShipment(updatedShipment);
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!shipment) {
    return <div className="container page-content">Shipment not found.</div>;
  }

  // Get current location from the latest event if available
  const currentLocation = shipment.events && shipment.events.length > 0 
    ? shipment.events[shipment.events.length - 1].location 
    : shipment.origin;

  return (
    <div className="container page-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <button className="btn fade-in" style={{ background: 'transparent', boxShadow: 'none', border: '1px solid var(--border)' }} onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <button className="btn fade-in" onClick={() => setUpdateModalOpen(true)}>
          <Edit3 size={18} /> Update Status
        </button>
      </div>

      <div className="glass-panel fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 className="title-gradient" style={{ marginBottom: '8px' }}>{shipment.tracking_number}</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              From <strong>{shipment.origin}</strong> to <strong>{shipment.destination}</strong>
            </p>
          </div>
          <span className={`status-badge status-${shipment.status}`} style={{ fontSize: '0.85rem', padding: '6px 16px' }}>
            {shipment.status.replace('_', ' ')}
          </span>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '24px 0' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          
          {/* Tracking Timeline */}
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
              <MapPin size={20} /> Tracking History
            </h3>
            <div className="timeline">
              {shipment.events.map((event, index) => (
                <div key={event.id} className="timeline-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 600 }}>{event.status.replace('_', ' ')}</span>
                      <span className="timeline-date">{new Date(event.timestamp).toLocaleString()}</span>
                    </div>
                    <div style={{ fontSize: '0.9rem' }}>{event.location}</div>
                    {event.notes && (
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                        {event.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Map */}
          <div>
            <h3 style={{ color: 'var(--text-muted)' }}>Shipment Details</h3>
            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
              <p style={{ margin: '8px 0', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Created At:</span>
                <span>{new Date(shipment.created_at).toLocaleString()}</span>
              </p>
              <p style={{ margin: '8px 0', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Estimated Delivery:</span>
                <span>{new Date(shipment.estimated_delivery).toLocaleString()}</span>
              </p>
            </div>

            <div style={{ height: '350px' }}>
               <MapRoute origin={shipment.origin} destination={shipment.destination} currentLocation={currentLocation} />
            </div>
          </div>
        </div>
      </div>

      <UpdateStatusModal 
        isOpen={isUpdateModalOpen} 
        onClose={() => setUpdateModalOpen(false)} 
        shipmentId={shipment.id} 
        onUpdated={handleStatusUpdated}
      />
    </div>
  );
}
