import { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

export default function CreateShipmentModal({ isOpen, onClose, onCreated }) {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    estimated_delivery: ''
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Generate a random tracking number
    const tracking_number = 'TRK-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    
    try {
      const payload = {
        tracking_number,
        origin: formData.origin,
        destination: formData.destination,
        estimated_delivery: formData.estimated_delivery ? new Date(formData.estimated_delivery).toISOString() : null
      };
      
      const response = await axios.post('http://localhost:8000/api/shipments/', payload);
      onCreated(response.data);
      onClose();
      setFormData({ origin: '', destination: '', estimated_delivery: '' });
    } catch (error) {
      console.error("Error creating shipment", error);
      alert("Failed to create shipment. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0 }}>Dispatch New Freight</h2>
          <button onClick={onClose} className="icon-btn"><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label>Origin Location</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Los Angeles, CA"
              value={formData.origin}
              onChange={e => setFormData({...formData, origin: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Destination Location</label>
            <input 
              required
              type="text" 
              placeholder="e.g. New York, NY"
              value={formData.destination}
              onChange={e => setFormData({...formData, destination: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Estimated Delivery Date</label>
            <input 
              required
              type="date" 
              value={formData.estimated_delivery}
              onChange={e => setFormData({...formData, estimated_delivery: e.target.value})}
              className="form-input"
            />
          </div>
          <button type="submit" className="btn" style={{ justifyContent: 'center', marginTop: '16px' }} disabled={loading}>
            {loading ? 'Dispatching...' : 'Create Shipment'}
          </button>
        </form>
      </div>
    </div>
  );
}
