
"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const cinemaIcon = new L.DivIcon({
className: "",
html: `
<div style="
    background:#500606;
    color:#FEF9EE;
    width:34px;
    height:34px;
    border-radius:50%;
    display:flex;
    align-items:center;
    justify-content:center;
    border:3px solid #FEF9EE;
    box-shadow:0 2px 8px #0003;
    font-size:12px;
    font-weight:bold;
">🎬</div>
`,
iconSize: [34, 34],
iconAnchor: [17, 17],
});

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
return (
<MapContainer
  center={[37.176, -3.598]}
  zoom={14}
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
        <br />
        {cinema.description}
        </Popup>
    </Marker>
    ))}
</MapContainer>
);
}
