'use client';

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CollectionPoint } from "@/data/points";
import { getPinCategory } from "./pointCategories";
import MapLegend from "./MapLegend";

const pinSvg = (color: string) => `
  <svg width="26" height="38" viewBox="0 0 24 36" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z"
          fill="${color}" stroke="white" stroke-width="2"/>
    <circle cx="12" cy="12" r="4.5" fill="white"/>
  </svg>`;

const iconCache = new Map<string, L.DivIcon>();
function getPinIcon(color: string): L.DivIcon {
  const cached = iconCache.get(color);
  if (cached) return cached;

  const icon = L.divIcon({
    className: "",
    html: pinSvg(color),
    iconSize: [26, 38],
    iconAnchor: [13, 38],
    popupAnchor: [0, -34],
  });
  iconCache.set(color, icon);
  return icon;
}

// Reenquadra o mapa para abranger os pontos ao escolher um bairro
function FitToPoints({ points }: { points: CollectionPoint[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 0) return;
    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
  }, [points, map]);
  return null;
}

interface RecycleMapProps {
  points: CollectionPoint[];
}

export default function RecycleMap({ points }: RecycleMapProps) {
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[-8.05, -34.9]}
        zoom={12}
        scrollWheelZoom
        className="h-full w-full"
      >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitToPoints points={points} />
      {points.map((point, index) => (
        <Marker key={index} position={[point.lat, point.lng]} icon={getPinIcon(getPinCategory(point.type).color)}>
          <Popup>
            <strong>{point.kind || "Ponto de coleta"}</strong>
            <br />
            {point.address && (
              <>
                {point.address}
                <br />
              </>
            )}
            <span style={{ color: "#2ECC71" }}>Bairro:</span> {point.neighborhood}
            <br />
            <span style={{ color: "#2ECC71" }}>Aceita:</span> {point.type}
          </Popup>
        </Marker>
      ))}
      </MapContainer>
      <MapLegend />
    </div>
  );
}
