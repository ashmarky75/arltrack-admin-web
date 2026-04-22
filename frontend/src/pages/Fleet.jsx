import { useState } from "react";

const vehicles = [
    {
        name: "L300",
        type: "Mitsubishi · Van",
        plate: "ABC 123",
        seats: 7,
        fuel: "Diesel",
        trans: "Manual",
        status: "Rented",
        maintenance: 82,
        extra: "Rented to: Juan Dela",
        return: "Mar 28, 2026",
    },
    {
        name: "S.PRESSO",
        type: "Suzuki · Hatchback",
        plate: "DEF 456",
        seats: 4,
        fuel: "Gasoline",
        trans: "Automatic",
        status: "Available",
        maintenance: 34,
        extra: "Next service: Apr 15, 2026",
    },
    {
        name: "Avanza",
        type: "Toyota · MPV",
        plate: "GHI 789",
        seats: 7,
        fuel: "Gasoline",
        trans: "Automatic",
        status: "Maintenance",
        maintenance: 91,
        extra: "Next service: Apr 1, 2026",
    },
    {
        name: "EON",
        type: "Hyundai · Hatchback",
        plate: "JKL 012",
        seats: 4,
        fuel: "Gasoline",
        trans: "Manual",
        status: "Available",
        maintenance: 18,
        extra: "Next service: May 1, 2026",
    },
    {
        name: "Wigo",
        type: "Toyota · Hatchback",
        plate: "MNO 345",
        seats: 4,
        fuel: "Gasoline",
        trans: "Automatic",
        status: "Reserved",
        maintenance: 12,
        extra: "Reserved by: Ana Reyes",
        return: "Mar 29, 2026",
    },
    {
        name: "Veloz",
        type: "Toyota · MPV",
        plate: "PQR 678",
        seats: 7,
        fuel: "Gasoline",
        trans: "Automatic",
        status: "Rented",
        maintenance: 8,
        extra: "Rented to: Maria Santos",
        return: "Mar 30, 2026",
    },
];

export default function FleetCards() {
    const [view, setView] = useState("cards");

    return (
        <div className="p-6 space-y-6 font-sans">

            {/* TOP BAR */}
            <div className="flex flex-wrap justify-between items-center gap-3">

                <div className="flex gap-2">
                    <button
                        onClick={() => setView("cards")}
                        className={`px-4 py-2 rounded-xl text-sm ${
                            view === "cards"
                                ? "bg-arl-primary text-white"
                                : "border"
                        }`}
                    >
                        Cards
                    </button>
                    <button className="px-4 py-2 rounded-xl text-sm border">
                        Schedule
                    </button>
                </div>

                <div className="flex gap-3 flex-wrap items-center">
                    <input
                        placeholder="Search vehicle..."
                        className="px-4 py-2 border rounded-xl text-sm"
                    />
                    <select className="px-3 py-2 border rounded-xl text-sm">
                        <option>All Types</option>
                    </select>
                </div>
            </div>

            {/* STATUS FILTERS */}
            <div className="flex gap-6 text-sm flex-wrap">
                <Filter label="All" count="6" />
                <Filter label="Available" count="2" color="bg-green-500" />
                <Filter label="Rented" count="2" color="bg-blue-500" />
                <Filter label="Reserved" count="1" color="bg-orange-500" />
                <Filter label="Maintenance" count="1" color="bg-red-500" />
            </div>

            {/* CARDS GRID */}
            <div className="grid md:grid-cols-3 gap-6">
                {vehicles.map((v, i) => (
                    <VehicleCard key={i} v={v} />
                ))}
            </div>

            {/* FOOTER */}
            <div className="bg-white p-4 rounded-2xl shadow-soft flex justify-between items-center">
                <h3 className="font-semibold">Maintenance Schedule</h3>
                <button className="text-sm text-arl-primary font-medium">
                    + Log Service
                </button>
            </div>
        </div>
    );
}

/* COMPONENTS */

function VehicleCard({ v }) {
    return (
        <div className="bg-white p-5 rounded-2xl shadow-soft border space-y-4">

            {/* HEADER */}
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg">{v.name}</h3>
                    <p className="text-xs text-gray-400">{v.type}</p>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-md mt-1 inline-block">
                        {v.plate}
                    </span>
                </div>

                <StatusBadge status={v.status} />
            </div>

            {/* SPECS */}
            <div className="grid grid-cols-3 text-sm text-center border-t pt-3">
                <div>
                    <p className="text-gray-400 text-xs">Seats</p>
                    <p className="font-semibold">{v.seats}</p>
                </div>
                <div>
                    <p className="text-gray-400 text-xs">Fuel</p>
                    <p className="font-semibold">{v.fuel}</p>
                </div>
                <div>
                    <p className="text-gray-400 text-xs">Trans.</p>
                    <p className="font-semibold">{v.trans}</p>
                </div>
            </div>

            {/* MAINTENANCE BAR */}
            <div>
                <p className="text-xs text-gray-400 mb-1">
                    Maintenance Interval
                </p>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                    <div
                        className="h-2 rounded-full bg-arl-primary"
                        style={{ width: `${v.maintenance}%` }}
                    ></div>
                </div>
                <p className="text-xs text-right text-gray-500 mt-1">
                    {v.maintenance}%
                </p>
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center text-sm">
                <div>
                    <p>{v.extra}</p>
                    {v.return && (
                        <p className="text-xs text-gray-400">
                            Return: {v.return}
                        </p>
                    )}
                </div>

                <button className="px-3 py-1 border rounded-lg text-sm">
                    Details →
                </button>
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        Available: "bg-green-100 text-green-700",
        Rented: "bg-blue-100 text-blue-700",
        Reserved: "bg-orange-100 text-orange-700",
        Maintenance: "bg-red-100 text-red-600",
    };

    return (
        <span className={`px-3 py-1 text-xs rounded-full ${styles[status]}`}>
            {status}
        </span>
    );
}

function Filter({ label, count, color }) {
    return (
        <div className="flex items-center gap-2">
            {color && <div className={`w-2 h-2 rounded-full ${color}`}></div>}
            <span className="text-gray-600">{label}</span>
            <span className="font-semibold">{count}</span>
        </div>
    );
}