import { useState } from "react";

export default function Bookings() {
    const [activeFilter, setActiveFilter] = useState("All time");

    const bookings = [
        {
            ref: "BK-2026-041",
            name: "Maria Santos",
            phone: "09171234567",
            vehicle: "Veloz",
            type: "Wedding Services",
            dates: "Mar 28–30",
            duration: "22 hrs/day",
            fee: "₱5,997",
            payment: "Fully Paid",
            status: "Active",
        },
        {
            ref: "BK-2026-040",
            name: "Juan Dela Cruz",
            phone: "09281234567",
            vehicle: "L300",
            type: "Family Trip",
            dates: "Mar 27–28",
            duration: "12 hrs/day",
            fee: "₱3,998",
            payment: "50% Paid",
            status: "Active",
        },
        {
            ref: "BK-2026-039",
            name: "Ana Reyes",
            phone: "09391234567",
            vehicle: "Wigo",
            type: "Airport Drop-off",
            dates: "Mar 29",
            duration: "12 hrs/day",
            fee: "₱1,249",
            payment: "Deposit",
            status: "Confirmed",
        },
    ];

    return (
        <div className="p-6 space-y-6 font-sans">

            {/* TOP STATS */}
            <div className="grid grid-cols-5 gap-4">
                <StatCard title="All Bookings" value="12" active />
                <StatCard title="Pending Approval" value="5" color="text-orange-500" />
                <StatCard title="Confirmed" value="2" color="text-green-600" />
                <StatCard title="Active / Ongoing" value="2" color="text-blue-600" />
                <StatCard title="Completed" value="3" color="text-teal-600" />
            </div>

            {/* FILTER BAR */}
            <div className="flex flex-wrap gap-3 items-center bg-white p-4 rounded-2xl shadow-soft border">

                <input
                    type="text"
                    placeholder="Search by customer, ref, vehicle..."
                    className="flex-1 min-w-[200px] px-4 py-2 border rounded-xl text-sm outline-none"
                />

                <select className="px-3 py-2 border rounded-xl text-sm">
                    <option>All Vehicles</option>
                </select>

                <select className="px-3 py-2 border rounded-xl text-sm">
                    <option>All Payments</option>
                </select>

                {/* Time Filters */}
                {["All time", "Today", "This week", "This month"].map((f) => (
                    <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm ${
                            activeFilter === f
                                ? "bg-arl-primary text-white"
                                : "border"
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-2xl shadow-soft border overflow-hidden">

                {/* HEADER */}
                <div className="flex justify-between items-center p-4 border-b">
                    <h3 className="font-semibold">
                        All Bookings <span className="text-gray-400 text-sm ml-2">12 results</span>
                    </h3>

                    <div className="flex gap-2">
                        <button className="px-3 py-1 border rounded-lg text-sm">Export</button>
                        <button className="px-3 py-1 border rounded-lg text-sm">Columns</button>
                    </div>
                </div>

                {/* TABLE */}
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                        <tr>
                            <th className="p-3 text-left">Ref #</th>
                            <th className="p-3 text-left">Customer</th>
                            <th className="p-3 text-left">Vehicle</th>
                            <th className="p-3 text-left">Dates</th>
                            <th className="p-3 text-left">Duration</th>
                            <th className="p-3 text-left">Total Fee</th>
                            <th className="p-3 text-left">Payment</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3"></th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookings.map((b, i) => (
                            <tr key={i} className="border-t hover:bg-gray-50">
                                <td className="p-3 text-arl-primary font-medium">{b.ref}</td>

                                <td className="p-3">
                                    <div className="font-semibold">{b.name}</div>
                                    <div className="text-xs text-gray-400">{b.phone}</div>
                                </td>

                                <td className="p-3">
                                    <div>{b.vehicle}</div>
                                    <div className="text-xs text-gray-400">{b.type}</div>
                                </td>

                                <td className="p-3">
                                    <div>{b.dates}</div>
                                </td>

                                <td className="p-3">{b.duration}</td>

                                <td className="p-3 font-semibold">{b.fee}</td>

                                <td className="p-3">
                                    <Badge type="payment" value={b.payment} />
                                </td>

                                <td className="p-3">
                                    <Badge type="status" value={b.status} />
                                </td>

                                <td className="p-3">
                                    <button className="px-3 py-1 text-sm border rounded-lg">
                                        View →
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/* COMPONENTS */

function StatCard({ title, value, active, color }) {
    return (
        <div
            className={`p-4 rounded-2xl border bg-white ${
                active ? "border-arl-primary shadow-soft" : ""
            }`}
        >
            <div className={`text-lg font-bold ${color || "text-arl-dark"}`}>
                {value}
            </div>
            <div className="text-xs text-gray-400">{title}</div>
        </div>
    );
}

function Badge({ type, value }) {
    const styles = {
        "Fully Paid": "bg-green-100 text-green-700",
        "50% Paid": "bg-blue-100 text-blue-700",
        Deposit: "bg-orange-100 text-orange-700",
        Unpaid: "bg-red-100 text-red-600",

        Active: "bg-blue-100 text-blue-700",
        Confirmed: "bg-green-100 text-green-700",
        Completed: "bg-gray-100 text-gray-600",
        Declined: "bg-red-100 text-red-600",
    };

    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[value]}`}>
            {value}
        </span>
    );
}