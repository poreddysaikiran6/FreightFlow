import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ShipmentDetails from './pages/ShipmentDetails';
import CreateShipmentModal from './components/CreateShipmentModal';

function App() {
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  
  // We use a refresh trigger to tell Dashboard to reload data when a new shipment is created
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleCreated = (newShipment) => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <Router>
      <Navbar onNewDispatch={() => setCreateModalOpen(true)} />
      
      <Routes>
        <Route path="/" element={<Dashboard refreshTrigger={refreshTrigger} />} />
        <Route path="/shipment/:id" element={<ShipmentDetails />} />
      </Routes>

      <CreateShipmentModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setCreateModalOpen(false)} 
        onCreated={handleCreated} 
      />
    </Router>
  );
}

export default App;
