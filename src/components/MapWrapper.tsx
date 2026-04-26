"use client";

import dynamic from 'next/dynamic';

const MapPickerNoSSR = dynamic(() => import('./MapPicker'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-200 animate-pulse rounded-md flex items-center justify-center text-status-slate text-sm font-medium">Loading Map...</div>
});

interface MapWrapperProps {
  floorMapUrl: string;
  onLocationSelect: (x: number, y: number) => void;
}

export default function MapWrapper(props: MapWrapperProps) {
  return (
    <div className="w-full h-64 border-2 border-navy border-opacity-10 rounded-md">
      <MapPickerNoSSR {...props} />
    </div>
  );
}
