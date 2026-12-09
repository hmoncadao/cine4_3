
"use client";

import { useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";

type Cinema = {
  id: string;
  number: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
};

type Props = {
  cinemas: Cinema[];
  onSelect: (cinema: Cinema) => void;
};

export default function CinemaMap({ cinemas, onSelect }: Props) {
  const cinemaIcon = useMemo(
    () =>
      new L.DivIcon({
        className: "",
        html: `
          <div style="
            background:#500606;
            color:#FEF9EE;
            width:32px;
            height:32px;
            border-radius:50%;
            display:flex;
            align-items:center;
            justify-content:center;
            border:3px solid #FEF9EE;
            box-shadow:0 2px 8px #0003;
            font-size:12px;
            font-weight:bold;
          "></div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      }),
    []
  );

  return (
    <MapContainer
      center={[37.1773, -3.5986]}
      zoom={13}
      scrollWheelZoom={false}
      style={{
        height: "100%",
        width: "100%",
        minHeight: "380px",
        zIndex: 0,
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {cinemas.map((cinema) => (
        <Marker
          key={cinema.id}
          position={[cinema.lat, cinema.lng]}
          icon={cinemaIcon}
          eventHandlers={{
            click: () => onSelect(cinema),
          }}
        >
          <Popup>
            <strong>{cinema.name}</strong>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
