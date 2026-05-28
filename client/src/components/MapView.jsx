import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  Polyline,
  useMap,
} from "react-leaflet";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getOfficeCoordinates } from "../utils/distance";

// Fix Leaflet default marker issue
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// User icon
const userIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwODU0ZTgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMiIGZpbGw9IiMwODU0ZTgiLz48L3N2Zz4=",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

// Office icon
const officeIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNlYTU4MzAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjEgMTBjMCA3LTktMTMtOS0xM3MtOS02LTktMTNhOSA5IDAgMCAxIDE4IDB6Ii8+PC9zdmc+",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Auto center map
const AutoCenter = ({ center, zoom }) => {
  const map = useMap();

  useEffect(() => {
    if (!center || !map) return;

    map.setView(center, zoom, {
      animate: true,
    });
  }, [center, zoom, map]);

  return null;
};

// Fit map bounds
const FitBounds = ({ bounds }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !bounds?.length) return;

    map.fitBounds(bounds, {
      padding: [40, 40],
    });
  }, [map, bounds]);

  return null;
};

export const MapView = ({
  offices = [],
  userLocation = null,
  selectedOffice = null,
  onOfficeSelect = null,
  routeCoordinates = [],
  zoom = 13,
  showUserLocation = true,
  showRadius = false,
  radiusKm = 50,
  className = "",
}) => {
  const navigate = useNavigate();

  const [mapCenter, setMapCenter] = useState([
    20.5937,
    78.9629,
  ]);

  const isValidCoordinate = (value) => {
    const number = Number(value);

    return (
      typeof number === "number" &&
      !Number.isNaN(number) &&
      Number.isFinite(number)
    );
  };

  const validOffices = offices
    .map((office) => {
      const coords = getOfficeCoordinates(office);

      return coords
        ? {
            ...office,
            coordinates: coords,
          }
        : null;
    })
    .filter(Boolean);

  // Set map center
  useEffect(() => {
    if (
      userLocation &&
      isValidCoordinate(userLocation.latitude) &&
      isValidCoordinate(userLocation.longitude)
    ) {
      setMapCenter([
        Number(userLocation.latitude),
        Number(userLocation.longitude),
      ]);
    } else if (validOffices.length > 0) {
      const firstOffice = validOffices[0];

      setMapCenter([
        Number(firstOffice.coordinates.latitude),
        Number(firstOffice.coordinates.longitude),
      ]);
    }
  }, [userLocation, validOffices]);

  const selectedOfficeCoords = selectedOffice
    ? getOfficeCoordinates(selectedOffice)
    : null;

  const displayCenter = selectedOfficeCoords
    ? [
        Number(selectedOfficeCoords.latitude),
        Number(selectedOfficeCoords.longitude),
      ]
    : mapCenter;

  // Fallback route
  const fallbackRoute =
    !routeCoordinates?.length &&
    selectedOfficeCoords &&
    userLocation &&
    isValidCoordinate(userLocation.latitude) &&
    isValidCoordinate(userLocation.longitude)
      ? [
          [
            Number(userLocation.latitude),
            Number(userLocation.longitude),
          ],
          [
            Number(selectedOfficeCoords.latitude),
            Number(selectedOfficeCoords.longitude),
          ],
        ]
      : [];

  const activeRoute =
    routeCoordinates?.length > 0
      ? routeCoordinates
      : fallbackRoute;

  return (
    <div
      className={`relative w-full h-full rounded-2xl overflow-hidden ${className}`}
    >
      <MapContainer
        center={displayCenter}
        zoom={zoom}
        className="w-full h-full"
      >
        {/* Auto center */}
        <AutoCenter
          center={displayCenter}
          zoom={zoom}
        />

        {/* Tile layer */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {/* Fit route */}
        {activeRoute?.length > 0 && (
          <FitBounds bounds={activeRoute} />
        )}

        {/* User marker */}
        {userLocation && showUserLocation && (
          <>
            <Marker
              position={[
                Number(userLocation.latitude),
                Number(userLocation.longitude),
              ]}
              icon={userIcon}
            >
              <Popup>
                <div className="text-sm font-semibold">
                  Your Location
                </div>
              </Popup>
            </Marker>

            {/* Radius circle */}
            {showRadius && (
              <Circle
                center={[
                  Number(userLocation.latitude),
                  Number(userLocation.longitude),
                ]}
                radius={radiusKm * 1000}
                pathOptions={{
                  color: "#0854e8",
                  fillColor: "#0854e8",
                  fillOpacity: 0.1,
                  weight: 2,
                  dashArray: "5,5",
                }}
              />
            )}
          </>
        )}

        {/* Office markers */}
        {validOffices.map((office) => (
          <Marker
            key={office.id}
            position={[
              Number(
                office.coordinates.latitude
              ),
              Number(
                office.coordinates.longitude
              ),
            ]}
            icon={officeIcon}
            eventHandlers={{
              click: () =>
                onOfficeSelect?.(office),
            }}
          >
            <Popup>
              <div className="w-56 space-y-2">
                <div className="font-semibold text-slate-900">
                  {office.name ||
                    office["Office Name"] ||
                    "Unnamed Office"}
                </div>

                <div className="text-sm text-slate-600">
                  {office.address ||
                    office["Address"] ||
                    "Address not available"}
                </div>

                {(office.contact_phone ||
                  office["Contact Number"]) && (
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">
                      Phone:
                    </span>{" "}
                    {office.contact_phone ||
                      office["Contact Number"]}
                  </div>
                )}

                {office.distance && (
                  <div className="text-sm font-medium text-orange-600">
                    Distance: {office.distance}km
                  </div>
                )}

                {office.contact_email && (
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">
                      Email:
                    </span>{" "}
                    {office.contact_email}
                  </div>
                )}

                <button
                  onClick={() => {
                    const officeName =
                      office["Office Name"] ||
                      office.name ||
                      "";

                    navigate(
                      `/offices?search=${encodeURIComponent(
                        officeName
                      )}&highlight=${office.id}`
                    );
                  }}
                  className="mt-3 w-full rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700 transition"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Route line */}
        {activeRoute?.length > 1 && (
          <Polyline
            positions={activeRoute}
            pathOptions={{
              color: routeCoordinates?.length
                ? "#f97316"
                : "#0b74de",
              weight: 5,
              opacity: 0.85,
              dashArray: routeCoordinates?.length
                ? ""
                : "6,8",
            }}
          />
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;