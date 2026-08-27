'use client';

// ==============================================================================
// LeafletMapPicker Component - Geo-Tagging & Pin Drop on OpenStreetMap
// ==============================================================================

import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Compass, AlertCircle, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { JHARKHAND_DISTRICTS } from '@/lib/constants';

interface LeafletMapPickerProps {
  latitude: number;
  longitude: number;
  onLocationChange: (lat: number, lng: number, detectedDistrict?: string, detectedAddress?: string) => void;
  selectedDistrict?: string;
}

export default function LeafletMapPicker({
  latitude,
  longitude,
  onLocationChange,
  selectedDistrict
}: LeafletMapPickerProps) {
  const { lang } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [detectedAddr, setDetectedAddr] = useState<string | null>(null);

  // Initialize Leaflet dynamically on the client
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      const L = (await import('leaflet')).default;

      // Custom Pin Icon using standard Leaflet DivIcon
      const createCustomIcon = () => {
        return L.divIcon({
          className: 'custom-leaflet-marker',
          html: `
            <div style="
              background-color: #047857;
              width: 36px;
              height: 36px;
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              border: 3px solid #ffffff;
              box-shadow: 0 4px 8px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <div style="
                width: 10px;
                height: 10px;
                background-color: #ffffff;
                border-radius: 50%;
              "></div>
            </div>
          `,
          iconSize: [36, 36],
          iconAnchor: [18, 36]
        });
      };

      const initialLat = latitude || 23.3441; // Default Ranchi
      const initialLng = longitude || 85.3096;

      const map = L.map(mapContainerRef.current).setView([initialLat, initialLng], 12);
      mapInstanceRef.current = map;

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(map);

      // Add draggable marker
      const marker = L.marker([initialLat, initialLng], {
        icon: createCustomIcon(),
        draggable: true
      }).addTo(map);
      markerRef.current = marker;

      marker.on('dragend', async (event: any) => {
        const position = event.target.getLatLng();
        handleCoordinatesSelected(position.lat, position.lng);
      });

      map.on('click', (event: any) => {
        const { lat, lng } = event.latlng;
        marker.setLatLng([lat, lng]);
        handleCoordinatesSelected(lat, lng);
      });
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update map center when district changes externally
  useEffect(() => {
    if (selectedDistrict && mapInstanceRef.current) {
      const match = JHARKHAND_DISTRICTS.find(
        d => d.name.toLowerCase() === selectedDistrict.toLowerCase()
      );
      if (match && markerRef.current) {
        mapInstanceRef.current.setView([match.lat, match.lng], 13);
        markerRef.current.setLatLng([match.lat, match.lng]);
      }
    }
  }, [selectedDistrict]);

  const handleCoordinatesSelected = async (lat: number, lng: number) => {
    let nearestDistrict: string | undefined;
    
    // Find closest district mathematically
    let minDistance = Infinity;
    for (const d of JHARKHAND_DISTRICTS) {
      const dist = Math.hypot(d.lat - lat, d.lng - lng);
      if (dist < minDistance) {
        minDistance = dist;
        nearestDistrict = d.name;
      }
    }

    // Try reverse geocoding via OpenStreetMap Nominatim with timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        const address = data.display_name;
        setDetectedAddr(address);
        onLocationChange(lat, lng, nearestDistrict, address);
        return;
      }
    } catch (e) {
      // Fallback
    }

    onLocationChange(lat, lng, nearestDistrict);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        if (mapInstanceRef.current && markerRef.current) {
          mapInstanceRef.current.setView([lat, lng], 15);
          markerRef.current.setLatLng([lat, lng]);
        }

        handleCoordinatesSelected(lat, lng);
      },
      (error) => {
        setIsLocating(false);
        setGeoError('Unable to retrieve your location. Please enable GPS permissions or drag the pin on map.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-3">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-emerald-600" />
            {lang === 'hi' ? 'मानचित्र पर समस्या का स्थान चुनें' : 'Pin Exact Problem Location on Map'}
          </span>
          <span className="text-[11px] text-slate-600 block">
            {lang === 'hi' ? 'मानचित्र पर कहीं भी क्लिक करें या पिन खींचें' : 'Click anywhere on map or drag the green pin'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isLocating}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 active:bg-emerald-300 rounded-lg transition-colors border border-emerald-300 shadow-xs"
        >
          <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
          {isLocating ? (lang === 'hi' ? 'जीपीएस खोज रहा है...' : 'Detecting GPS...') : (lang === 'hi' ? 'मेरी वर्तमान लोकेशन लें' : 'Detect My Location')}
        </button>
      </div>

      {geoError && (
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{geoError}</span>
        </div>
      )}

      {/* Map Container */}
      <div className="relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden border border-slate-300 shadow-inner bg-slate-100">
        <div ref={mapContainerRef} className="w-full h-full" />
      </div>

      {/* Coordinates pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-100 p-2.5 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-mono text-slate-800 font-medium">
            Lat: {latitude ? latitude.toFixed(5) : '23.34410'}°, Lng: {longitude ? longitude.toFixed(5) : '85.30960'}°
          </span>
        </div>
        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          ✓ PostGIS Coordinates Active
        </span>
      </div>
    </div>
  );
}
