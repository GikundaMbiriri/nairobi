"use client";

import { useEffect } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  NAIROBI_CENTER,
  type MetroDestination,
} from "@/components/metro-destinations-data";

const pinIcon = L.divIcon({
  className: "nairobi-map-pin",
  html: `<span style="
    display:block;
    width:18px;
    height:18px;
    border-radius:50%;
    background:#12AFB9;
    border:3px solid #1D2558;
    box-shadow:0 2px 8px rgba(0,0,0,.35);
  "></span>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  popupAnchor: [0, -12],
});

const activePinIcon = L.divIcon({
  className: "nairobi-map-pin",
  html: `<span style="
    display:block;
    width:22px;
    height:22px;
    border-radius:50%;
    background:#D9ED43;
    border:3px solid #1D2558;
    box-shadow:0 2px 10px rgba(0,0,0,.4);
  "></span>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  popupAnchor: [0, -14],
});

function FlyToActive({
  destination,
}: {
  destination: MetroDestination | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!destination) {
      map.flyTo(NAIROBI_CENTER, 12, { duration: 0.8 });
      return;
    }
    map.flyTo(destination.position, 13.5, { duration: 0.85 });
  }, [destination, map]);

  return null;
}

export function NairobiMap({
  destinations,
  activeId,
  onSelect,
}: {
  destinations: MetroDestination[];
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const active = destinations.find((d) => d.id === activeId) ?? null;

  return (
    <MapContainer
      center={NAIROBI_CENTER}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full"
      style={{ background: "#2a3148" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToActive destination={active} />
      {destinations.map((d) => (
        <Marker
          key={d.id}
          position={d.position}
          icon={d.id === activeId ? activePinIcon : pinIcon}
          eventHandlers={{
            click: () => onSelect(d.id),
          }}
        >
          <Popup>
            <strong>{d.name}</strong>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
