'use client';

// ==============================================================================
// JharkhandOverviewMap Component - Interactive GIS Map of All Community Challenges
// ==============================================================================

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChallengeItem } from '@/lib/types';
import { THEMATIC_DOMAINS, LIFECYCLE_STAGES } from '@/lib/constants';
import { useLanguage } from '@/context/LanguageContext';

interface JharkhandOverviewMapProps {
  challenges: ChallengeItem[];
  selectedDistrict?: string;
}

export default function JharkhandOverviewMap({
  challenges,
  selectedDistrict
}: JharkhandOverviewMapProps) {
  const { lang } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      const L = (await import('leaflet')).default;

      // Centered on Jharkhand state
      const map = L.map(mapContainerRef.current).setView([23.6102, 85.2799], 8);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }).addTo(map);

      // Add markers for all challenges
      challenges.forEach((challenge) => {
        const domain = THEMATIC_DOMAINS.find((d) => d.id === challenge.domainId);
        const stage = LIFECYCLE_STAGES[challenge.status];
        const color = domain ? domain.colorCode : '#047857';

        const customIcon = L.divIcon({
          className: 'custom-challenge-pin',
          html: `
            <div style="
              background-color: ${color};
              width: 32px;
              height: 32px;
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              border: 2.5px solid #ffffff;
              box-shadow: 0 4px 6px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <div style="
                width: 8px;
                height: 8px;
                background-color: #ffffff;
                border-radius: 50%;
              "></div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 32]
        });

        const marker = L.marker([challenge.latitude, challenge.longitude], {
          icon: customIcon
        }).addTo(map);

        // Rich popup
        const popupContent = `
          <div style="font-family: system-ui, sans-serif; font-size: 12px; min-width: 220px; padding: 4px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <span style="background: #ecfdf5; color: #047857; font-weight: 700; font-size: 10px; padding: 2px 6px; border-radius: 4px; border: 1px solid #a7f3d0;">
                ${challenge.trackingId}
              </span>
              <span style="font-weight: 600; color: #475569; font-size: 10px;">
                ${challenge.district}
              </span>
            </div>
            <h4 style="font-weight: 700; color: #0f172a; font-size: 13px; line-height: 1.3; margin: 4px 0;">
              ${challenge.title}
            </h4>
            <div style="margin: 6px 0; font-size: 11px; color: #64748b;">
              Stage: <strong>${stage ? stage.labelEn : challenge.status}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; border-top: 1px solid #e2e8f0; pt: 6px;">
              <span style="font-weight: 600; color: #047857;">👥 ${challenge.endorsementsCount} Endorsements</span>
              <a href="/challenge/${challenge.id}" style="background: #047857; color: white; padding: 3px 8px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 11px;">
                View Details →
              </a>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent);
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
  }, [challenges]);

  return (
    <div className="relative w-full h-[420px] rounded-3xl overflow-hidden border border-emerald-900/15 shadow-lg bg-slate-100">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
