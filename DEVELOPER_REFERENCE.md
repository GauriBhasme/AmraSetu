# Developer Reference: Location & Maps Implementation

## Architecture Overview

### Component Hierarchy

```
App.jsx
├── /offices route
│   └── OfficesPage.jsx
│       ├── useGeolocation hook
│       ├── officeService (API calls)
│       └── OfficeCard components
│           ├── distance.js utilities
│           └── Google Maps integration
│
└── /map route
    └── MapPage.jsx
        ├── useGeolocation hook
        ├── officeService (API calls)
        └── MapView component (React Leaflet)
            ├── Custom markers (user + offices)
            ├── Popups with office info
            └── Radius circle visualization
```

## Key Functions & Exports

### distance.js
```javascript
export const calculateDistance(lat1, lon1, lat2, lon2) → number
export const sortOfficesByDistance(offices, userLat, userLon) → Array
export const filterOfficesByRadius(offices, radiusKm) → Array
export const formatDistance(distance) → string
export const openGoogleMapsDirections(startLat, startLon, endLat, endLon, label) → void
```

### useGeolocation.js
```javascript
export const useGeolocation() → {
  location: { latitude, longitude, accuracy, timestamp } | null,
  loading: boolean,
  error: string | null,
  requestLocation: () => void,
  clearLocation: () => void,
  hasPermission: boolean
}
```

### officeService.js
```javascript
export const officeService = {
  getAllOffices() → Promise<Array>,
  getNearbyOffices(latitude, longitude, radiusKm) → Promise<Array>,
  getOfficeById(officeId) → Promise<Object>
}
```

### MapView.jsx
```javascript
export const MapView = ({
  offices: Array,
  userLocation: Object | null,
  selectedOffice: Object | null,
  onOfficeSelect: (office) => void,
  zoom: number = 13,
  showUserLocation: boolean = true,
  showRadius: boolean = false,
  radiusKm: number = 50,
  className: string = ""
}) → JSX
```

## Data Flow

### "Near Me" Filter Flow
```
1. User clicks "Near Me" button
   ↓
2. useGeolocation hook requests browser location
   ↓
3. Browser shows permission prompt
   ↓
4. User grants permission
   ↓
5. Location data returned: { latitude, longitude, accuracy }
   ↓
6. OfficesPage filters offices:
   - sortOfficesByDistance() - add distance to each
   - filterOfficesByRadius() - keep only within radius
   ↓
7. OfficeCard displays:
   - Distance badge
   - "Get Directions" button
   ↓
8. User clicks "Get Directions"
   ↓
9. openGoogleMapsDirections() opens Google Maps tab
```

### Map Page Flow
```
1. User navigates to /map
   ↓
2. MapPage component mounts
   ↓
3. useGeolocation requests location (optional)
   ↓
4. officeService.getAllOffices() fetches office list
   ↓
5. MapView renders:
   - Map centered on user or first office
   - User location marker (blue)
   - Office markers (orange)
   - Popup on marker click
   ↓
6. User can search/filter/sort
   ↓
7. Filtered offices update map display
```

## Distance Calculation Details

### Haversine Formula Implementation
```javascript
const R = 6371; // Earth's radius in kilometers
const dLat = (lat2 - lat1) * (Math.PI / 180);
const dLon = (lon2 - lon1) * (Math.PI / 180);
const a = 
  Math.sin(dLat/2) * Math.sin(dLat/2) +
  Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) *
  Math.sin(dLon/2) * Math.sin(dLon/2);
const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
const distance = R * c;
```

**Accuracy**: ±0.5% for distances up to 200km
**Performance**: O(1) calculation time

## State Management

### OfficesPage State
```javascript
const [offices, setOffices] = useState([]); // All offices from API
const [filteredOffices, setFilteredOffices] = useState([]); // After filtering
const [searchQuery, setSearchQuery] = useState(""); // Search term
const [departmentFilter, setDepartmentFilter] = useState("All"); // Category
const [showNearMe, setShowNearMe] = useState(false); // Near Me toggle
const [nearbyRadius, setNearbyRadius] = useState(25); // Radius in km
const { location: userLocation } = useGeolocation(); // Current location
```

### MapPage State
```javascript
const [offices, setOffices] = useState([]); // All offices
const [filteredOffices, setFilteredOffices] = useState([]); // Filtered list
const [selectedOffice, setSelectedOffice] = useState(null); // Selected marker
const [sortBy, setSortBy] = useState("distance"); // Sort order
const [radiusFilter, setRadiusFilter] = useState(50); // Map radius
const [searchQuery, setSearchQuery] = useState(""); // Search text
const { location: userLocation } = useGeolocation(); // User location
```

## Event Handlers

### OfficesPage Handlers
```javascript
handleToggleNearMe() {
  // If disabled and no location, request it
  if (!showNearMe && !userLocation && !geoError) {
    requestLocation();
  }
  setShowNearMe(!showNearMe);
}

handleClearFilters() {
  setSearchQuery("");
  setDepartmentFilter("All");
  setShowNearMe(false);
}
```

### MapPage Handlers
```javascript
handleOfficeSelect(office) {
  // Update selected office for sidebar
  setSelectedOffice(office);
  // Could add map pan to office location
}

handleToggleNearMe() {
  // Similar to OfficesPage
}
```

## Performance Considerations

### Memoization
```javascript
// OfficesPage - Memoized filtered list
const filteredOffices = useMemo(() => {
  // All filtering logic here
}, [offices, searchQuery, departmentFilter, showNearMe, userLocation, nearbyRadius]);

// Only recalculates when dependencies change
```

### Distance Calculation Optimization
```javascript
// sortOfficesByDistance adds distance property
// Avoid recalculating on each render
// Use useMemo in components that use distances
```

### Map Rendering
```javascript
// MapView uses keys on markers for efficient re-rendering
{offices.map((office) => (
  <Marker key={office.id} ... />
))}
```

## Browser APIs Used

### Geolocation API
```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    // Success: position.coords has latitude, longitude, accuracy
  },
  (error) => {
    // Error: error.code has permission status
  },
  {
    enableHighAccuracy: true,  // Use GPS if available
    timeout: 10000,            // Wait up to 10 seconds
    maximumAge: 0              // Don't use cached location
  }
);
```

### Leaflet Map
```javascript
<MapContainer center={[lat, lon]} zoom={13} className="w-full h-full">
  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
  <Marker position={[lat, lon]} icon={customIcon} />
  <Popup>Office info</Popup>
  <Circle center={[lat, lon]} radius={50000} /> {/* 50km in meters */}
</MapContainer>
```

## Error Handling Patterns

### Geolocation Errors
```javascript
switch (err.code) {
  case 1: // PERMISSION_DENIED
    setError("User denied location permission");
    break;
  case 2: // POSITION_UNAVAILABLE
    setError("Location information unavailable");
    break;
  case 3: // TIMEOUT
    setError("Location request timed out");
    break;
}
```

### API Errors
```javascript
try {
  const data = await officeService.getAllOffices();
  setOffices(data);
} catch (error) {
  setError(error.message || "Failed to load offices");
  // Show error UI to user
}
```

## Styling Approach

### Tailwind CSS Classes
- `rounded-2xl` - Rounded corners
- `border border-slate-200` - Subtle borders
- `shadow-lg shadow-orange-500/20` - Colored shadows
- `bg-gradient-to-r from-orange-600 to-orange-500` - Gradients
- `hover:-translate-y-0.5` - Elevation effects
- `transition duration-300` - Smooth animations

### Responsive Design
```javascript
// Mobile-first approach
className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
// 1 column on mobile, 2 on small screens, 4 on large

className="flex flex-col lg:grid-cols-[1fr_380px]"
// Column on mobile, 2-column on desktop
```

## Testing Scenarios

### Location Permission Tests
1. Allow permission → Location works ✓
2. Deny permission → Graceful error ✓
3. Timeout → Error message ✓
4. Unsupported browser → Graceful message ✓

### Distance Calculation Tests
```javascript
// Known distances between coordinates
const dist = calculateDistance(21.8386, 77.7496, 21.8530, 77.7492);
console.assert(dist > 0 && dist < 2, "Distance should be ~1.5km");
```

### Map Rendering Tests
1. Load map without location → Show India center ✓
2. Load map with location → Center on user ✓
3. Click marker → Show popup ✓
4. Search → Filter markers ✓

## Deployment Checklist

- [x] Build succeeds: `npm run build`
- [x] No console errors in browser
- [x] All images/assets load correctly
- [x] Responsive design works on mobile
- [x] Google Maps opens in new tab
- [x] Location permission flow works
- [x] Search/filter functionality works
- [x] API endpoints responding
- [x] CORS headers correct
- [x] Environment variables set

## Future Optimization Ideas

1. **Virtual Scrolling**: For 1000+ office lists
2. **Web Workers**: Calculate distances in background
3. **Service Workers**: Cache API responses
4. **Geolocation Caching**: Save user location temporarily
5. **Marker Clustering**: Group nearby offices on map
6. **Route Optimization**: Show best multi-office route
7. **Offline Maps**: Download map tiles for offline use
8. **Progressive Enhancement**: Core features work without JS

## Browser Compatibility

| Browser | Geolocation | Leaflet | Status |
|---------|-------------|---------|--------|
| Chrome 90+ | ✓ | ✓ | Full support |
| Firefox 88+ | ✓ | ✓ | Full support |
| Edge 90+ | ✓ | ✓ | Full support |
| Safari 14+ | ✓ | ✓ | Full support |
| IE 11 | ✓ | ✗ | Not supported |
| Mobile browsers | ✓ | ✓ | Full support |

---

**Last Updated**: May 21, 2026
**Status**: Production Ready ✅
