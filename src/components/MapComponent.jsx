import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SERVICE_CATEGORIES } from '../constants/serviceData';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons by category
const createCategoryIcon = (category) => {
  const colors = {
    pg: '#3B82F6',
    restaurant: '#F97316',
    mess: '#EAB308',
    laundry: '#A855F7',
    medical: '#22C55E',
    stationery: '#6366F1',
    cafe: '#F59E0B',
    grocery: '#14B8A6',
  };

  const color = colors[category] || '#6B7280';

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        border: 3px solid white;
      ">
        <div style="transform: rotate(45deg); color: white; font-size: 14px; font-weight: bold;">
          ${category.charAt(0).toUpperCase()}
        </div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};

// College marker icon
const collegeIcon = L.divIcon({
  className: 'college-marker',
  html: `
    <div style="
      background: linear-gradient(135deg, #6366F1, #8B5CF6);
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 20px rgba(99, 102, 241, 0.5);
      border: 4px solid white;
    ">
      <span style="color: white; font-size: 20px;">🎓</span>
    </div>
  `,
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -24],
});

// Component to recenter map when center changes
function RecenterMap({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function MapComponent({
  center = [30.3165, 78.0322],
  zoom = 14,
  services = [],
  college = null,
  onMarkerClick = () => {},
  height = '400px',
  showControls = true,
}) {
  const getCategoryName = (categoryId) => {
    const category = SERVICE_CATEGORIES.find(c => c.id === categoryId);
    return category ? category.name : categoryId;
  };

  const formatPrice = (service) => {
    if (service.monthlyRent) {
      return `₹${service.monthlyRent.toLocaleString()}/month`;
    }
    if (service.foodCost) {
      return `₹${service.foodCost.toLocaleString()}/month`;
    }
    if (service.priceRange && service.priceRange.min > 0) {
      return `₹${service.priceRange.min} - ₹${service.priceRange.max}`;
    }
    return 'Contact for price';
  };

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={showControls}
        zoomControl={showControls}
      >
        <RecenterMap center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* College Marker */}
        {college && (
          <Marker
            position={[college.latitude, college.longitude]}
            icon={collegeIcon}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-gray-900 text-sm mb-1">{college.shortName}</h3>
                <p className="text-xs text-gray-600">{college.area}, {college.city}</p>
                <div className="mt-2 px-2 py-1 bg-indigo-100 rounded text-xs text-indigo-700 inline-block">
                  Your College
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Service Markers */}
        {services.map((service) => (
          <Marker
            key={service.id}
            position={[service.latitude, service.longitude]}
            icon={createCategoryIcon(service.category)}
            eventHandlers={{
              click: () => onMarkerClick(service),
            }}
          >
            <Popup>
              <div className="p-2 min-w-[220px]">
                <div className="flex items-start gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${SERVICE_CATEGORIES.find(c => c.id === service.category)?.color || 'from-gray-500 to-gray-600'} flex items-center justify-center text-white text-xs font-bold`}>
                    {service.category.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">{service.name}</h3>
                    <p className="text-xs text-gray-500">{getCategoryName(service.category)}</p>
                  </div>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Distance</span>
                    <span className="font-medium text-gray-700">{service.distance}m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Price</span>
                    <span className="font-medium text-green-600">{formatPrice(service)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Rating</span>
                    <span className="font-medium text-amber-600">⭐ {service.rating}</span>
                  </div>
                </div>
                <button
                  onClick={() => onMarkerClick(service)}
                  className="mt-3 w-full py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Legend */}
      {showControls && (
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg z-20">
          <p className="text-xs font-semibold text-gray-700 mb-2">Legend</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {SERVICE_CATEGORIES.slice(0, 6).map((cat) => (
              <div key={cat.id} className="flex items-center gap-1.5">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${cat.color}`}></div>
                <span className="text-[10px] text-gray-600">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MapComponent;
