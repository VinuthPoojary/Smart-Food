import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Truck, Utensils, Heart } from 'lucide-react';

interface MapMarker {
  id: string;
  type: 'donor' | 'ngo' | 'volunteer';
  name: string;
  x: number;
  y: number;
}

const mockMarkers: MapMarker[] = [
  { id: '1', type: 'donor', name: 'Green Plate', x: 25, y: 30 },
  { id: '2', type: 'donor', name: 'Bella Kitchen', x: 70, y: 25 },
  { id: '3', type: 'ngo', name: 'Hope Shelter', x: 45, y: 55 },
  { id: '4', type: 'ngo', name: 'Food Bank', x: 80, y: 60 },
  { id: '5', type: 'volunteer', name: 'Mike R.', x: 35, y: 45 },
  { id: '6', type: 'volunteer', name: 'Sarah L.', x: 60, y: 40 },
];

const getMarkerIcon = (type: string) => {
  switch (type) {
    case 'donor':
      return <Utensils className="w-3 h-3" />;
    case 'ngo':
      return <Heart className="w-3 h-3" />;
    case 'volunteer':
      return <Truck className="w-3 h-3" />;
    default:
      return <MapPin className="w-3 h-3" />;
  }
};

const getMarkerColor = (type: string) => {
  switch (type) {
    case 'donor':
      return 'bg-emerald-500';
    case 'ngo':
      return 'bg-blue-500';
    case 'volunteer':
      return 'bg-teal-500';
    default:
      return 'bg-gray-500';
  }
};

interface LiveMapProps {
  height?: string;
  showMarkers?: boolean;
  interactive?: boolean;
}

export const LiveMap: React.FC<LiveMapProps> = ({
  height = '400px',
  showMarkers = true,
  interactive = true,
}) => {
  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden bg-gray-100"
      style={{ height }}
    >
      {/* Map Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Roads */}
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#d1d5db" strokeWidth="8" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#d1d5db" strokeWidth="8" />
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="#e5e7eb" strokeWidth="4" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="#e5e7eb" strokeWidth="4" />
          <line x1="0" y1="25%" x2="100%" y2="25%" stroke="#e5e7eb" strokeWidth="4" />
          <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#e5e7eb" strokeWidth="4" />
          
          {/* Parks */}
          <rect x="10%" y="10%" width="12%" height="12%" fill="#bbf7d0" rx="8" />
          <rect x="75%" y="75%" width="15%" height="10%" fill="#bbf7d0" rx="8" />
          
          {/* Water */}
          <rect x="60%" y="15%" width="25%" height="8%" fill="#bfdbfe" rx="8" />
        </svg>
      </div>

      {/* Live Indicator */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-medium text-gray-700">Live Map</span>
      </div>

      {/* Map Controls */}
      {interactive && (
        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Navigation className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors text-lg font-bold text-gray-600">
            +
          </button>
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors text-lg font-bold text-gray-600">
            −
          </button>
        </div>
      )}

      {/* Markers */}
      {showMarkers && mockMarkers.map((marker, index) => (
        <motion.div
          key={marker.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1, duration: 0.3 }}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
        >
          <div className="group relative">
            <div className={`w-8 h-8 ${getMarkerColor(marker.type)} rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition-transform`}>
              {getMarkerIcon(marker.type)}
            </div>
            
            {/* Pulse Effect */}
            <span className={`absolute inset-0 rounded-full ${getMarkerColor(marker.type)} opacity-30 animate-ping`}></span>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-gray-900 text-white text-xs font-medium px-2 py-1 rounded-lg whitespace-nowrap">
                {marker.name}
              </div>
              <div className="w-2 h-2 bg-gray-900 transform rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1"></div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm">
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-gray-600">Donors</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">NGOs</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
            <span className="text-gray-600">Volunteers</span>
          </div>
        </div>
      </div>
    </div>
  );
};
