
import React, {useRef} from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css"
import L from 'leaflet';
const Geotracking = ({ latitude, longitude }) =>
    {
        
        const mapRef = useRef(null);
       // let latitude = -25.74486;
       // let longitude =28.18783;
         const customIcon = new L.Icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });
        const position = [latitude, longitude];
        return(<MapContainer center={[latitude, longitude]} zoom={10} ref={mapRef} style={{height: "40vh", width: "40vw"}}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {/* Additional map layers or components can be added here */}
            <Marker position={position} icon={customIcon}>
            
            <Popup>
                <div>
                <h3>Custom Icon Marker!</h3>
                <p>This marker uses a custom red icon.</p>
                </div>
            </Popup>
            </Marker>
            </MapContainer>)
            
    }; export default Geotracking;