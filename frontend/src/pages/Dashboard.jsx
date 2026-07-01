import { useEffect, useState } from 'react';
import axios from 'axios';
import DashboardStats from '../components/DashboardStats';
import ShipmentTable from '../components/ShipmentTable';
import { PackageSearch } from 'lucide-react';

export default function Dashboard({ refreshTrigger }) {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/shipments/');
        setShipments(response.data);
      } catch (error) {
        console.error("Error fetching shipments:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchShipments();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container page-content">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }} className="fade-in">
        <PackageSearch size={32} color="var(--primary)" />
        <h1 style={{ margin: 0 }}>Command Center</h1>
      </div>
      
      <DashboardStats shipments={shipments} />
      <ShipmentTable shipments={shipments} />
    </div>
  );
}
