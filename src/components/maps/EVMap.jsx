"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";


/* --------------------------------------------------
   LEAFLET CORE & REACT-LEAFLET IMPORTS
-------------------------------------------------- */
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/* --------------------------------------------------
   FIX: LEAFLET DEFAULT MARKER ICON ISSUE (NEXT.JS)
-------------------------------------------------- */
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* --------------------------------------------------
   HARD-CODED EV STATION DATA
   (No DB used – easy to replace later)
-------------------------------------------------- */
/* const EV_STATIONS = [
  {
    id: 12,
    name: "MG Road EV Station",
    lat: 12.9758,
    lng: 77.6055,
    status: "Available",
  },
  {
    id: 13,
    name: "Indiranagar EV Hub",
    lat: 12.9719,
    lng: 77.6412,
    status: "Fast Charging",
  },
  {
    id: 14,
    name: "Whitefield Charge Point",
    lat: 12.9698,
    lng: 77.7499,
    status: "Busy",
  },
  {
    id: 15,
    name: "Electronic City EV Station",
    lat: 12.8452,
    lng: 77.6600,
    status: "Available",
  },
]; */

const EV_STATIONS = [
  {
    id: 1,
    name: "Guwahati EV Station",
    lat: 26.1445,
    lng: 91.7362,
    chargerType: "Fast DC",
    price: "₹18 / kWh",
    slots: 3,
  },
  {
    id: 2,
    name: "Dispur EV Station",
    lat: 26.1408,
    lng: 91.79,
    chargerType: "AC Type 2",
    price: "₹12 / kWh",
    slots: 5,
  },
  {
    id: 3,
    name: "Dibrugarh EV Station",
    lat: 27.4728,
    lng: 94.912,
    chargerType: "Fast DC",
    price: "₹19 / kWh",
    slots: 2,
  },
  {
    id: 4,
    name: "Itanagar EV Station",
    lat: 27.0844,
    lng: 93.6053,
    chargerType: "AC Slow",
    price: "₹10 / kWh",
    slots: 6,
  },
  {
    id: 5,
    name: "Aizawl EV Station",
    lat: 23.7271,
    lng: 92.7176,
    chargerType: "Fast DC",
    price: "₹20 / kWh",
    slots: 1,
  },
  {
    id: 6,
    name: "Agartala EV Station",
    lat: 23.8315,
    lng: 91.2868,
    chargerType: "AC Type 2",
    price: "₹11 / kWh",
    slots: 4,
  },
  {
    id: 7,
    name: "Silchar EV Station",
    lat: 24.8333,
    lng: 92.7789,
    chargerType: "Fast DC",
    price: "₹18 / kWh",
    slots: 3,
  },
  {
    id: 8,
    name: "Imphal EV Station",
    lat: 24.817,
    lng: 93.9368,
    chargerType: "AC Slow",
    price: "₹9 / kWh",
    slots: 5,
  },
  {
    id: 9,
    name: "Dimapur EV Station",
    lat: 25.909,
    lng: 93.7266,
    chargerType: "Fast DC",
    price: "₹21 / kWh",
    slots: 2,
  },
  {
    id: 10,
    name: "Shillong EV Station",
    lat: 25.5788,
    lng: 91.8933,
    chargerType: "AC Type 2",
    price: "₹12 / kWh",
    slots: 6,
  },
  {
    id: 11,
    name: "Gangtok EV Station",
    lat: 27.3389,
    lng: 88.6065,
    chargerType: "Fast DC",
    price: "₹22 / kWh",
    slots: 1,
  },
  {
    id: 12,
    name: "MG Road EV Station",
    lat: 12.9758,
    lng: 77.6055,
    chargerType: "Ultra Fast DC",
    price: "₹25 / kWh",
    slots: 2,
  },
  {
    id: 13,
    name: "Indiranagar EV Hub",
    lat: 12.9719,
    lng: 77.6412,
    chargerType: "Fast DC",
    price: "₹21 / kWh",
    slots: 4,
  },
  {
    id: 14,
    name: "Whitefield Charge Point",
    lat: 12.9698,
    lng: 77.7499,
    chargerType: "AC Type 2",
    price: "₹11 / kWh",
    slots: 0,
  },
  {
    id: 15,
    name: "Electronic City EV Station",
    lat: 12.8452,
    lng: 77.66,
    chargerType: "Ultra Fast DC",
    price: "₹24 / kWh",
    slots: 3,
  },
];



/* --------------------------------------------------
   MAIN MAP COMPONENT
-------------------------------------------------- */
const EVMap = () => {
    const [selectedStation, setSelectedStation] = useState(null);
    const { user } = useAuth();
    const router = useRouter();


  return (
    <MapContainer
      center={[26.1408, 91.7362]} // Initial center (Bangalore)
      zoom={8}
      scrollWheelZoom={true}
      className="h-full w-full z-0"
    >
      {/* --------------------------------------------------
          BASE MAP TILES (OPENSTREETMAP)
      -------------------------------------------------- */}
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* --------------------------------------------------
          EV STATION MARKERS (LOOPED)
      -------------------------------------------------- */}

{selectedStation && (
  <div className="
    fixed inset-0 z-999
    flex items-center justify-center
    bg-black/50
  ">
    <div className="
      w-full max-w-md
      rounded-xl
      bg-white
      p-6
      shadow-xl
      space-y-4
    ">
      {/* Title */}
      <h2 className="text-xl font-bold text-slate-800">
        {selectedStation.name}
      </h2>

      {/* Info */}
      <div className="space-y-2 text-sm text-slate-600">
        <div>⚡ Charger Type: {selectedStation.chargerType}</div>
        <div>💰 Price: {selectedStation.price}</div>
        <div>🅿️ Slots Available: {selectedStation.slots}</div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
  className="
    flex-1 rounded-md
    bg-emerald-500
    py-2 text-white
    hover:bg-emerald-600
    disabled:bg-gray-400
    cursor-pointer
  "
  disabled={selectedStation.slots === 0}
  onClick={() => {
    // 🔐 1. Check login
    if (!user) {
      router.push("/user/login");
      return;
    }

    // ❌ 2. No slots
    if (selectedStation.slots === 0) {
      return;
    }

    // ✅ 3. Redirect to booking page with data
    router.push(
      `/booking?stationId=${selectedStation.id}
      &name=${encodeURIComponent(selectedStation.name)}
      &charger=${encodeURIComponent(selectedStation.chargerType)}
      &price=${encodeURIComponent(selectedStation.price)}
      &slots=${selectedStation.slots}`
    );
  }}
>
  Book Slot
</button>


        <button
          className="
            flex-1 rounded-md
            border border-slate-300
            py-2 text-slate-700
            hover:bg-slate-100
            cursor-pointer
          "
          onClick={() => setSelectedStation(null)}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}





    {EV_STATIONS.map((station) => (
  <Marker
    key={station.id}
    position={[station.lat, station.lng]}
    eventHandlers={{
      click: () => {
        setSelectedStation(station);
      },
    }}
  />
))}

    </MapContainer>
  );
};

export default EVMap;
