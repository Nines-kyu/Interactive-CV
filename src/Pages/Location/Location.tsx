import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Bundlers break Leaflet's default icon path detection, so give the marker
// the bundled images explicitly (same sizes as Leaflet's default icon).
const defaultMarker = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

const Location: React.FC = () => {
  // Coordinates for Valenzuela City
  const valenzuelaCoords: [number, number] = [14.694883595446168, 120.97204997435432];

  return (
    <div className="flex flex-col min-h-full items-center justify-center p-6 border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <div className="w-full max-w-2xl h-96 rounded-lg shadow-lg overflow-hidden">
        <MapContainer
          center={valenzuelaCoords}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={valenzuelaCoords} icon={defaultMarker}>
            <Popup>
              Valenzuela City, Metro Manila <br /> <span aria-hidden="true">📍</span> My home city.
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <h2 className="text-2xl font-bold mt-4 mb-4 text-softWhite"><span aria-hidden="true">📍</span> My Location</h2>
      <p className="text-steelGray mb-4">
        I am based in <span className="font-semibold">Valenzuela City, Metro Manila</span>.
      </p>
    </div>
  );
};

export default Location;
