import { Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar({ onNewDispatch }) {
  return (
    <nav className="navbar fade-in">
      <Link to="/" className="nav-brand">
        <Truck color="var(--primary)" size={28} />
        <span>Freight<span style={{color: 'var(--primary)'}}>Flow</span></span>
      </Link>
      <div>
        <button className="btn" onClick={onNewDispatch}>New Dispatch</button>
      </div>
    </nav>
  );
}
