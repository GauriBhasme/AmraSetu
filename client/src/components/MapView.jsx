import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Custom icon for user location
const userIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwODU0ZTgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMiIGZpbGw9IiMwODU0ZTgiLz48L3N2Zz4=",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

// Custom icon for office locations
const officeIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNlYTU4MzAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjEgMTBjMCA3LTktMTMtOS0xM3MtOS02LTktMTNhOSA5IDAgMCAxIDE4IDB6Ii8+PC9zdmc+",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Helper component to programmatically pan/zoom React Leaflet maps
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

/**
 * MapView Component - Display offices on an interactive map
 */
export const MapView = ({
  offices = [],
  userLocation = null,
  selectedOffice = null,
  onOfficeSelect = null,
  zoom = 13,
  showUserLocation = true,
  showRadius = false,
  radiusKm = 50,
  className = "",
}) => {
  const navigate = useNavigate();
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // Center of India

  const isValidCoordinate = (value) => {
    const number = Number(value);
    return typeof number === "number" && !Number.isNaN(number) && Number.isFinite(number);
  };

  const validOffices = offices.filter(
    (office) =>
      isValidCoordinate(office.latitude) && isValidCoordinate(office.longitude)
  );

  // Update map center based on user location or first valid office
  useEffect(() => {
    if (userLocation && isValidCoordinate(userLocation.latitude) && isValidCoordinate(userLocation.longitude)) {
      setMapCenter([userLocation.latitude, userLocation.longitude]);
    } else if (validOffices.length > 0) {
      const firstOffice = validOffices[0];
      setMapCenter([Number(firstOffice.latitude), Number(firstOffice.longitude)]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation?.latitude, userLocation?.longitude, validOffices.length]);

  // Use selected office for center if available and valid
  const displayCenter = selectedOffice && isValidCoordinate(selectedOffice.latitude) && isValidCoordinate(selectedOffice.longitude)
    ? [Number(selectedOffice.latitude), Number(selectedOffice.longitude)]
    : mapCenter;

  return (
    <div className={`relative w-full h-full rounded-2xl overflow-hidden ${className}`}>
      <MapContainer center={displayCenter} zoom={zoom} className="w-full h-full">
        {/* Helper component for pan/zoom */}
        <ChangeView center={displayCenter} zoom={zoom} />

        {/* Map Tile Layer */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* User Location Marker */}
        {userLocation && showUserLocation && (
          <>
            <Marker
              position={[userLocation.latitude, userLocation.longitude]}
              icon={userIcon}
            >
              <Popup>
                <div className="text-sm font-semibold">Your Location</div>
              </Popup>
            </Marker>

            {/* Radius Circle */}
            {showRadius && (
              <Circle
                center={[userLocation.latitude, userLocation.longitude]}
                radius={radiusKm * 1000} // Convert km to meters
                pathOptions={{
                  color: "#0854e8",
                  fillColor: "#0854e8",
                  fillOpacity: 0.1,
                  weight: 2,
                  dashArray: "5, 5",
                }}
              />
            )}
          </>
        )}

        {/* Office Markers */}
        {validOffices.map((office) => (
          <Marker
            key={office.id}
            position={[Number(office.latitude), Number(office.longitude)]}
            icon={officeIcon}
            eventHandlers={{
              click: () => onOfficeSelect?.(office),
            }}
          >
            <Popup>
              <div className="w-56 space-y-2">
                <div className="font-semibold text-slate-900">
                  {office.name || office["Office Name"] || "Unnamed Office"}
                </div>
                <div className="text-sm text-slate-600">
                  {office.address || office["Address"] || "Address not available"}
                </div>
                {(office.contact_phone || office["Contact Number"]) && (
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Phone:</span> {office.contact_phone || office["Contact Number"]}
                  </div>
                )}
                {office.distance && (
                  <div className="text-sm font-medium text-orange-600">
                    Distance: {office.distance}km
                  </div>
                )}
                {office.contact_email && (
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Email:</span> {office.contact_email}
                  </div>
                )}
                <button
                  onClick={() => {
                    const officeName = office["Office Name"] || office.name || "";
                    navigate(`/offices?search=${encodeURIComponent(officeName)}&highlight=${office.id}`);
                  }}
                  className="mt-3 w-full rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700 transition"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
