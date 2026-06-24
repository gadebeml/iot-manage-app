// App.js
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon issue in Leaflet + Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function App() {
  const [users, setUsers] = useState([]);

  // Simulate fetching user coordinates from an API
  useEffect(() => {
    // Example: Replace with your API call
    const fetchedUsers = [
      { id: 1, name: "Alice", lat: -25.7479, lng: 28.2293 },
      { id: 2, name: "Bob", lat: -26.2041, lng: 28.0473 },
      { id: 3, name: "Charlie", lat: -33.9249, lng: 18.4241 },
    ];
    setUsers(fetchedUsers);
  }, []);

  return (
    <MapContainer
      center={[-28.0, 24.0]} // Center of South Africa
      zoom={5}
      style={{ height: "100vh", width: "100%" }}
    >
      {/* Map tiles */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Plot multiple markers */}
      {users.map((user) => (
        <Marker key={user.id} position={[user.lat, user.lng]}>
          <Popup>
            <strong>{user.name}</strong>
            <br />
            Lat: {user.lat}, Lng: {user.lng}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}