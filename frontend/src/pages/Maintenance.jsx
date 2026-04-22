import React from "react";

const services = [
  {
    vehicle: "L300",
    plate: "ABC 123",
    type: "Oil Change",
    due: "Mar 30, 2026",
    progress: 82,
    status: "Due Soon",
  },
  {
    vehicle: "Avanza",
    plate: "GHI 789",
    type: "Brake Inspection",
    due: "Apr 1, 2026",
    progress: 91,
    status: "Due Soon",
  },
  {
    vehicle: "S.PRESSO",
    plate: "DEF 456",
    type: "PMS",
    due: "Apr 15, 2026",
    progress: 34,
    status: "On Track",
  },
  {
    vehicle: "EON",
    plate: "JKL 012",
    type: "PMS",
    due: "May 1, 2026",
    progress: 18,
    status: "On Track",
  },
];

export default function Maintenance() {
  return (
    <div className="p-6 bg-arl-light min-h-screen space-y-6 font-sans">

      {/* TOP STATS */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard icon="🔴" value="0" label="Overdue" />
        <StatCard icon="⚠️" value="2" label="Due This Week" />
        <StatCard icon="🔧" value="1" label="In Service Now" />
        <StatCard icon="✅" value="18" label="Services YTD" />
      </div>

      {/* ALERT */}
      <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 rounded-xl px-4 py-3 flex justify-between items-center">
        <span>
          ⚠️ <strong>L300</strong> is due for Oil Change on <b>Mar 30</b> and{" "}
          <strong>Avanza</strong> is due for Brake Inspection on <b>Apr 1</b>.
        </span>
        <button className="text-sm font-semibold underline">
          Schedule now →
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-2 gap-6">

        {/* LEFT: SERVICE TABLE */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="p-4 border-b flex justify-between">
            <div>
              <h2 className="font-bold text-lg">Service Schedule</h2>
              <p className="text-sm text-gray-400">
                All vehicles · sorted by urgency
              </p>
            </div>
            <button className="text-sm text-arl-primary font-semibold">
              + Log
            </button>
          </div>

          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="p-3 text-left">Vehicle</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Next Due</th>
                <th className="p-3 text-left">Interval</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {services.map((s, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="p-3">
                    <div className="font-semibold">{s.vehicle}</div>
                    <div className="text-xs text-gray-400">{s.plate}</div>
                  </td>

                  <td className="p-3">{s.type}</td>

                  <td className="p-3 font-semibold text-arl-primary">
                    {s.due}
                  </td>

                  {/* PROGRESS BAR */}
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div
                          className={`h-2 rounded-full ${s.progress > 80
                              ? "bg-red-500"
                              : "bg-arl-primary"
                            }`}
                          style={{ width: `${s.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold">
                        {s.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${s.status === "Due Soon"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                        }`}
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* RIGHT: CALENDAR PLACEHOLDER */}
        <div className="bg-white rounded-2xl shadow-card p-4">
          <h2 className="font-bold text-lg mb-1">
            March – April 2026
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Service calendar view
          </p>

          {/* SIMPLE GRID CALENDAR */}
          <div className="grid grid-cols-7 gap-2 text-xs">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div key={day} className="text-center font-semibold text-gray-500">
                {day}
              </div>
            ))}

            {Array.from({ length: 35 }).map((_, i) => (
              <div
                key={i}
                className="h-16 border rounded-lg p-1 text-gray-500 relative"
              >
                <span className="text-[10px]">{i + 1}</span>

                {/* SAMPLE EVENTS */}
                {i === 28 && (
                  <div className="absolute bottom-1 left-1 right-1 bg-orange-100 text-orange-600 text-[9px] px-1 rounded">
                    L300 Oil Change
                  </div>
                )}

                {i === 30 && (
                  <div className="absolute bottom-1 left-1 right-1 bg-red-100 text-red-600 text-[9px] px-1 rounded">
                    Avanza Brakes
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

/* REUSABLE STAT CARD */
function StatCard({ icon, value, label }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft p-4 flex items-center gap-4">
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 text-xl">
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  );
}