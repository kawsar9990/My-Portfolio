"use client";

import React, { useEffect, useRef } from "react";

interface LeafletMarker {
  addTo(map: LeafletMap): LeafletMarker;
  bindPopup(html: string): LeafletMarker;
  openPopup(): LeafletMarker;
}

interface LeafletTileLayer {
  addTo(map: LeafletMap): LeafletTileLayer;
}

interface LeafletMap {
  remove(): void;
  setView(center: [number, number], zoom: number): LeafletMap;
}

interface LeafletDivIcon {
  options?: Record<string, unknown>;
}

interface Leaflet {
  map(element: HTMLDivElement, options: { scrollWheelZoom: boolean }): LeafletMap;
  tileLayer(url: string, options: { maxZoom: number; attribution: string }): LeafletTileLayer;
  marker(position: [number, number], options?: { icon: LeafletDivIcon }): LeafletMarker;
  divIcon(options: {
    className: string;
    html: string;
    iconSize: [number, number];
    iconAnchor: [number, number];
    popupAnchor: [number, number];
  }): LeafletDivIcon;
}

declare global {
  interface Window {
    L?: Leaflet;
  }
}

const GEOAPIFY_API_KEY = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY ?? "";

const GoogleMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: LeafletMap | undefined;

    const initMap = () => {
      if (!mapRef.current || !window.L || map) return;
      map = window.L.map(mapRef.current, { scrollWheelZoom: false }).setView(
        [24.285, 89.9167],
        12
      );
      window.L.tileLayer(`https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_API_KEY}`, {
        maxZoom: 20,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Powered by <a href="https://www.geoapify.com/">Geoapify</a>',
      }).addTo(map);

      const pinIcon = window.L.divIcon({
        className: "",
        html: '<div style="width:26px;height:26px;border-radius:50% 50% 50% 0;background:#4f46e5;border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.35);transform:rotate(-45deg)"></div>',
        iconSize: [26, 26],
        iconAnchor: [13, 26],
        popupAnchor: [0, -28],
      });

      window.L.marker([24.2513, 89.9167], { icon: pinIcon })
        .addTo(map)
        .bindPopup("<b>Tangail, Bangladesh</b>")
        .openPopup();
    };

    if (!document.querySelector('link[data-leaflet="css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      link.dataset.leaflet = "css";
      document.head.appendChild(link);
    }

    if (window.L) {
      initMap();
    } else {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = initMap;
      document.body.appendChild(script);
    }

    return () => {
      if (map) map.remove();
    };
  }, []);

  return (
    <div className="bg-slate-50 pb-10 dark:bg-[#141C2B]">
      <div className="container-site relative z-10">
        <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm dark:border-slate-800/80 sm:h-[380px] lg:h-[450px] 2xl:h-[520px]">
          <div ref={mapRef} className="absolute inset-0 h-full w-full" />
        </div>
      </div>
    </div>
  );
};

export default GoogleMap;
