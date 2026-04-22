import { useEffect, useState } from "react";

const vehiclesMock = [
  {
    id: 1,
    name: "Innova",
    plate: "GHI 789",
    lat: 14.5995,
    lng: 120.9842,
    status: "moving",
  },
  {
    id: 2,
    name: "L300",
    plate: "ABC 123",
    lat: 14.6095,
    lng: 120.9890,
    status: "idle",
  },
];

export default function GPSTracking() {
  const [vehicles, setVehicles] = useState([]);
  const [selected, setSelected] = useState(null);

  // simulate live updates
  useEffect(() => {
    setVehicles(vehiclesMock);

    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => ({
          ...v,
          lat: v.lat + (Math.random() - 0.5) * 0.001,
          lng: v.lng + (Math.random() - 0.5) * 0.001,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-full gap-4">

      {/* VEHICLE LIST */}
      <div className="w-72 bg-white border rounded-2xl p-4 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Vehicles</h2>

        <div className="space-y-2">
          {vehicles.map((v) => (
            <div
              key={v.id}
              onClick={() => setSelected(v)}
              className={`p-3 rounded-xl cursor-pointer border 
                ${selected?.id === v.id ? "bg-teal-50 border-teal-500" : "hover:bg-gray-50"}
              `}
            >
              <div className="font-medium">{v.name}</div>
              <div className="text-xs text-gray-500">{v.plate}</div>

              <div className={`text-xs mt-1 font-semibold
                ${v.status === "moving" ? "text-green-600" : "text-yellow-600"}
              `}>
                {v.status.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAP */}
      <div className="flex-1 bg-white border rounded-2xl overflow-hidden relative">

        {/* Fake Map Background (replace with real map) */}
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center text-gray-400">
          Map will render here
        </div>

        {/* Markers (visual simulation) */}
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="absolute w-3 h-3 bg-teal-600 rounded-full"
            style={{
              top: `${50 + v.lat % 1 * 100}px`,
              left: `${50 + v.lng % 1 * 100}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}