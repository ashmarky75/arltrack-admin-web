import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    vehicles: 12,
    bookings: 5,
    revenue: 12500,
    active: 4,
  });

  const [bookings, setBookings] = useState([
    { id: 1, name: "Juan Dela Cruz", car: "Innova", status: "Active" },
    { id: 2, name: "Maria Santos", car: "L300", status: "Pending" },
    { id: 3, name: "Pedro Reyes", car: "Ertiga", status: "Completed" },
  ]);

  const [alerts] = useState([
    { id: 1, text: "Brake pads need replacement (Starex)", type: "danger" },
    { id: 2, text: "Oil change overdue (L300)", type: "warn" },
  ]);

  return (
    <div className="p-6 space-y-6">

      {/* ── STATS ── */}
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="Total Vehicles" value={stats.vehicles} />
        <StatCard title="Active Bookings" value={stats.bookings} />
        <StatCard title="Revenue Today" value={`₱${stats.revenue}`} />
        <StatCard title="Vehicles in Use" value={stats.active} />
      </div>

      {/* ── MAIN GRID ── */}
      <div className="grid lg:grid-cols-3 gap-4">

        {/* BOOKINGS CHART */}
        <div className="col-span-2 bg-white p-4 rounded-2xl border shadow-sm">
          <h2 className="font-semibold mb-4">Bookings Overview</h2>

          {/* fake chart bars */}
          <div className="flex items-end gap-3 h-40">
            {[40, 60, 30, 80, 55, 70].map((h, i) => (
              <div key={i} className="flex-1 bg-teal-500 rounded-t-xl"
                style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* GPS MINI MAP */}
        <div className="bg-white p-4 rounded-2xl border shadow-sm relative">
          <h2 className="font-semibold mb-4">Live Vehicles</h2>

          <div className="h-40 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
            Map Preview
          </div>

          <div className="mt-3 text-sm text-gray-500">
            4 vehicles currently active
          </div>
        </div>
      </div>

      {/* ── BOTTOM GRID ── */}
      <div className="grid lg:grid-cols-2 gap-4">

        {/* ALERTS */}
        <div className="bg-white p-4 rounded-2xl border shadow-sm">
          <h2 className="font-semibold mb-4">Alerts</h2>

          <div className="space-y-2">
            {alerts.map(a => (
              <div key={a.id}
                className={`p-3 rounded-xl text-sm font-medium
                  ${a.type === "danger" ? "bg-red-50 text-red-600" : "bg-yellow-50 text-yellow-600"}
                `}
              >
                {a.text}
              </div>
            ))}
          </div>
        </div>

        {/* RECENT BOOKINGS */}
        <div className="bg-white p-4 rounded-2xl border shadow-sm">
          <h2 className="font-semibold mb-4">Recent Bookings</h2>

          <div className="space-y-3">
            {bookings.map(b => (
              <div key={b.id} className="flex justify-between items-center">
                <div>
                  <div className="font-medium">{b.name}</div>
                  <div className="text-xs text-gray-500">{b.car}</div>
                </div>

                <span className={`text-xs font-semibold px-2 py-1 rounded-full
                  ${b.status === "Active" && "bg-green-100 text-green-600"}
                  ${b.status === "Pending" && "bg-yellow-100 text-yellow-600"}
                  ${b.status === "Completed" && "bg-gray-200 text-gray-600"}
                `}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

/* ── COMPONENT ── */
function StatCard({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-2xl border shadow-sm">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
    </div>
  );
}