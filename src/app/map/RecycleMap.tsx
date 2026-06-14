'use client';

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CollectionPoint } from "@/data/points";

// Corrige o ícone padrão do Leaflet (quebra com bundlers) usando o CDN oficial.
const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface RecycleMapProps {
  points: CollectionPoint[];
}

export default function RecycleMap({ points }: RecycleMapProps) {
  return (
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
      {points.map((point, index) => (
        <Marker key={index} position={[point.lat, point.lng]} icon={markerIcon}>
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
  );
}
