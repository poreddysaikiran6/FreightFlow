export default function DashboardStats({ shipments }) {
  const total = shipments.length;
  const active = shipments.filter(s => s.status === 'IN_TRANSIT').length;
  const delayed = shipments.filter(s => s.status === 'DELAYED').length;
  const delivered = shipments.filter(s => s.status === 'DELIVERED').length;

  return (
    <div className="stats-grid fade-in">
      <div className="glass-panel stat-card">
        <span className="stat-title">Total Shipments</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="glass-panel stat-card">
        <span className="stat-title">In Transit</span>
        <span className="stat-value" style={{color: 'var(--status-transit)'}}>{active}</span>
      </div>
      <div className="glass-panel stat-card">
        <span className="stat-title">Delayed</span>
        <span className="stat-value" style={{color: 'var(--status-delayed)'}}>{delayed}</span>
      </div>
      <div className="glass-panel stat-card">
        <span className="stat-title">Delivered</span>
        <span className="stat-value" style={{color: 'var(--status-delivered)'}}>{delivered}</span>
      </div>
    </div>
  );
}
