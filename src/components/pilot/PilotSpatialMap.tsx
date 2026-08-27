'use client';

import React, { useEffect, useRef } from 'react';
import { MapPin, Navigation, Compass, Layers } from 'lucide-react';
import { PilotProject } from '@/types';

interface Props {
  pilots: {
    pilot: PilotProject;
    projectTitle: string;
    projectNumber: string;
    health: string;
  }[];
  selectedPilotId?: string;
  onSelectPilot?: (pilotId: string) => void;
}

export const PilotSpatialMap: React.FC<Props> = ({
  pilots,
  selectedPilotId,
  onSelectPilot,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    // Dynamically load Leaflet in the browser
    import('leaflet').then((L) => {
      // Import leaflet styles dynamically if needed
      if (!document.getElementById('leaflet-css-link')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css-link';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      // Default center: India (approx 20.5937, 78.9629)
      const map = L.map(mapContainerRef.current!).setView([18.5, 76.5], 5);
      mapInstanceRef.current = map;

      // Dark theme map tiles (CartoDB DarkMatter)
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        {
          attribution: '&copy; <a href="https://carto.com/">CartoDB</a> OpenStreetMap contributors',
          maxZoom: 18,
        }
      ).addTo(map);

      // Custom Pin Icons
      const customIcon = L.divIcon({
        className: 'custom-pilot-marker',
        html: `
          <div style="background-color: #2563eb; color: white; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 4px 12px rgba(37,99,235,0.5);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      pilots.forEach((item) => {
        const p = item.pilot;
        const marker = L.marker([p.latitude || 15.4926, p.longitude || 73.7736], {
          icon: customIcon,
        }).addTo(map);

        marker.bindPopup(`
          <div style="font-family: sans-serif; font-size: 12px; line-height: 1.4; color: #1e293b; padding: 4px;">
            <div style="font-weight: bold; color: #1d4ed8; font-size: 13px;">${item.projectNumber}</div>
            <div style="font-weight: 600; margin-top: 2px;">${item.projectTitle}</div>
            <div style="margin-top: 4px; color: #475569;">📍 ${p.location}</div>
            <div style="margin-top: 4px; color: #047857; font-weight: bold;">Status: ${p.validationStatus.toUpperCase()}</div>
            <div style="margin-top: 4px; font-size: 11px; color: #64748b;">Partner: ${p.industryPartnerName}</div>
          </div>
        `);

        marker.on('click', () => {
          if (onSelectPilot) onSelectPilot(p.id);
        });
      });
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [pilots]);

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl relative">
      <div className="absolute top-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/80 text-xs shadow-lg flex items-center gap-2">
        <Compass className="w-4 h-4 text-blue-400 animate-spin-slow" />
        <span className="font-bold text-white">Interactive Spatial Pilot Map (Leaflet.js)</span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono">
          {pilots.length} Deployment Sites
        </span>
      </div>

      <div ref={mapContainerRef} className="h-[420px] w-full z-10" />
    </div>
  );
};
