import { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

export default function UpdateStatusModal({ isOpen, onClose, shipmentId, onUpdated }) {
  const [formData, setFormData] = useState({
    status: 'IN_TRANSIT',
    location: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.put(`http://localhost:8000/api/shipments/${shipmentId}/status`, formData);
      onUpdated(response.data);
      onClose();
      setFormData({ status: 'IN_TRANSIT', location: '', notes: '' });
    } catch (error) {
      console.error("Error updating status", error);
      alert("Failed to update status.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0 }}>Update Shipment Status</h2>
          <button onClick={onClose} className="icon-btn"><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label>New Status</label>
            <select 
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value})}
              className="form-input"
            >
              <option value="PENDING">Pending</option>
              <option value="IN_TRANSIT">In Transit</option>
              <option value="DELAYED">Delayed</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
          <div className="form-group">
            <label>Current Location</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Memphis, TN Checkpoint"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Notes (Optional)</label>
            <textarea 
              placeholder="Any additional details..."
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
              className="form-input"
              rows={3}
            />
          </div>
          <button type="submit" className="btn" style={{ justifyContent: 'center', marginTop: '16px' }} disabled={loading}>
            {loading ? 'Updating...' : 'Save Update'}
          </button>
        </form>
      </div>
    </div>
  );
}
