import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet's default icon path issues in React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// A simple dictionary to map mock cities to coords for demo
const CITY_COORDS = {
  "Los Angeles, CA": [34.0522, -118.2437],
  "New York, NY": [40.7128, -74.0060],
  "Chicago, IL": [41.8781, -87.6298],
  "Austin, TX": [30.2672, -97.7431],
  "Miami, FL": [25.7617, -80.1918],
  "Seattle, WA": [47.6062, -122.3321],
  "Denver, CO": [39.7392, -104.9903],
  "Boston, MA": [42.3601, -71.0589]
};

// Fallback logic for random coords within US
const getRandomUSCoords = () => {
  const lat = 30 + Math.random() * 15;
  const lng = -120 + Math.random() * 40;
  return [lat, lng];
};

export default function MapRoute({ origin, destination, currentLocation }) {
  const [originPos, setOriginPos] = useState(null);
  const [destPos, setDestPos] = useState(null);
  const [currPos, setCurrPos] = useState(null);

  useEffect(() => {
    // In a real app, use a geocoding service. Here we mock it.
    const oPos = CITY_COORDS[origin] || getRandomUSCoords();
    const dPos = CITY_COORDS[destination] || getRandomUSCoords();
    
    setOriginPos(oPos);
    setDestPos(dPos);

    if (currentLocation) {
       // Just put current location somewhat between origin and dest for the visual effect
       setCurrPos([
           (oPos[0] + dPos[0]) / 2 + (Math.random() * 2 - 1),
           (oPos[1] + dPos[1]) / 2 + (Math.random() * 2 - 1)
       ]);
    }

  }, [origin, destination, currentLocation]);

  if (!originPos || !destPos) return <div>Loading map...</div>;

  const center = [
    (originPos[0] + destPos[0]) / 2,
    (originPos[1] + destPos[1]) / 2
  ];

  return (
    <div style={{ height: '100%', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
      <MapContainer center={center} zoom={4} style={{ height: '100%', width: '100%' }} zoomControl={false}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />
        
        <Marker position={originPos}>
          <Popup>Origin: {origin}</Popup>
        </Marker>
        
        <Marker position={destPos}>
          <Popup>Destination: {destination}</Popup>
        </Marker>

        {currPos && (
          <Marker position={currPos}>
             <Popup>Current Location: {currentLocation}</Popup>
          </Marker>
        )}

        <Polyline positions={[originPos, currPos || destPos, destPos]} color="var(--primary)" weight={3} dashArray="5, 10" />
      </MapContainer>
    </div>
  );
}
