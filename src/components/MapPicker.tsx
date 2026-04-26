"use client";

import { useEffect, useState } from 'react';
import { MapContainer, ImageOverlay, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in Leaflet with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapPickerProps {
  floorMapUrl: string;
  onLocationSelect: (x: number, y: number) => void;
  width?: number;
  height?: number;
}

function LocationMarker({ onSelect }: { onSelect: (x: number, y: number) => void }) {
  const [position, setPosition] = useState<L.LatLng | null>(null);
  
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelect(e.latlng.lng, e.latlng.lat);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function MapPicker({ floorMapUrl, onLocationSelect, width = 800, height = 600 }: MapPickerProps) {
  const bounds: L.LatLngBoundsExpression = [[0, 0], [height, width]];

  return (
    <MapContainer 
      crs={L.CRS.Simple} 
      bounds={bounds} 
      zoomControl={false}
      attributionControl={false}
      className="w-full h-full bg-slate-100 rounded-md overflow-hidden relative cursor-crosshair z-0"
    >
      <ImageOverlay url={floorMapUrl} bounds={bounds} />
      <LocationMarker onSelect={onLocationSelect} />
    </MapContainer>
  );
}
