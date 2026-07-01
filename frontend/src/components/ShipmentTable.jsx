import { useNavigate } from 'react-router-dom';

export default function ShipmentTable({ shipments }) {
  const navigate = useNavigate();

  return (
    <div className="glass-panel fade-in" style={{ animationDelay: '0.1s' }}>
      <h2 className="title-gradient">Active Logistics</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Tracking ID</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Est. Delivery</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map(shipment => (
              <tr key={shipment.id} onClick={() => navigate(`/shipment/${shipment.id}`)}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{shipment.tracking_number}</td>
                <td>{shipment.origin}</td>
                <td>{shipment.destination}</td>
                <td>
                  <span className={`status-badge status-${shipment.status}`}>
                    {shipment.status.replace('_', ' ')}
                  </span>
                </td>
                <td>{new Date(shipment.estimated_delivery).toLocaleDateString()}</td>
              </tr>
            ))}
            {shipments.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No shipments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
