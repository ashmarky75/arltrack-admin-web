import React from "react";

const customers = [
    {
        name: "Maria Santos",
        initials: "MS",
        phone: "09171234567",
        email: "maria@email.com",
        verified: true,
        bookings: 7,
        spend: "₱18,940",
        lastRental: "Mar 28, 2026",
        status: "Active",
    },
    {
        name: "Juan Dela Cruz",
        initials: "JD",
        phone: "09281234567",
        email: "juan@email.com",
        verified: true,
        bookings: 5,
        spend: "₱12,340",
        lastRental: "Mar 27, 2026",
        status: "Active",
    },
    {
        name: "Ana Reyes",
        initials: "AR",
        phone: "09391234567",
        email: "ana@email.com",
        verified: true,
        bookings: 3,
        spend: "₱4,620",
        lastRental: "Mar 29, 2026",
        status: "Active",
    },
    {
        name: "Carlo Mendoza",
        initials: "CM",
        phone: "09491234567",
        email: "carlo@email.com",
        verified: true,
        bookings: 8,
        spend: "₱14,890",
        lastRental: "Mar 25, 2026",
        status: "Inactive",
    },
    {
        name: "Rica Lim",
        initials: "RL",
        phone: "09591234567",
        email: "rica@email.com",
        verified: false,
        bookings: 2,
        spend: "₱2,498",
        lastRental: "Mar 24, 2026",
        status: "Inactive",
    },
];

export default function Customers() {
    return (
        <div className="p-6 space-y-6 bg-arl-light min-h-screen font-sans">

            {/* TOP STATS */}
            <div className="grid grid-cols-4 gap-4">
                <StatCard title="Total Customers" value="48" icon="👥" />
                <StatCard title="ID Verified" value="34" icon="✅" />
                <StatCard title="Active Renters" value="12" icon="🔄" />
                <StatCard title="Flagged" value="2" icon="🚩" />
            </div>

            {/* FILTER BAR */}
            <div className="bg-white rounded-2xl shadow-soft p-4 flex flex-wrap gap-3 items-center">
                <input
                    type="text"
                    placeholder="🔍 Search by name, phone, email..."
                    className="flex-1 px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-arl-primary"
                />

                <select className="px-3 py-2 rounded-xl border border-gray-200">
                    <option>All Customers</option>
                </select>

                <select className="px-3 py-2 rounded-xl border border-gray-200">
                    <option>All ID Status</option>
                </select>

                <button className="px-4 py-2 rounded-xl bg-arl-primary text-white">
                    Recent
                </button>
                <button className="px-4 py-2 rounded-xl border">Most Bookings</button>
                <button className="px-4 py-2 rounded-xl border">Top Spend</button>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="font-bold text-lg">
                        All Customers <span className="text-gray-400 text-sm">(10 results)</span>
                    </h2>

                    <div className="flex gap-2">
                        <button className="px-4 py-2 border rounded-xl text-sm">Columns</button>
                        <button className="px-4 py-2 border rounded-xl text-sm">Export</button>
                    </div>
                </div>

                <table className="w-full text-sm">
                    <thead className="text-gray-500 text-xs uppercase bg-gray-50">
                        <tr>
                            <th className="p-3 text-left">Customer</th>
                            <th className="p-3 text-left">Contact</th>
                            <th className="p-3 text-left">ID Status</th>
                            <th className="p-3 text-left">Bookings</th>
                            <th className="p-3 text-left">Total Spend</th>
                            <th className="p-3 text-left">Last Rental</th>
                            <th className="p-3 text-left">Account</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {customers.map((c, i) => (
                            <tr key={i} className="border-t hover:bg-gray-50">

                                {/* CUSTOMER */}
                                <td className="p-3 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-arl-primary text-white flex items-center justify-center font-bold">
                                        {c.initials}
                                    </div>
                                    <div>
                                        <div className="font-semibold">{c.name}</div>
                                        <div className="text-xs text-gray-400">Since 2025</div>
                                    </div>
                                </td>

                                {/* CONTACT */}
                                <td className="p-3">
                                    <div>{c.phone}</div>
                                    <div className="text-xs text-gray-400">{c.email}</div>
                                </td>

                                {/* ID STATUS */}
                                <td className="p-3">
                                    {c.verified ? (
                                        <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                                            ✓ Verified
                                        </span>
                                    ) : (
                                        <span className="px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
                                            Pending
                                        </span>
                                    )}
                                </td>

                                {/* BOOKINGS */}
                                <td className="p-3 font-semibold">{c.bookings}</td>

                                {/* SPEND */}
                                <td className="p-3">
                                    <div className="w-20 h-2 bg-gray-200 rounded-full mb-1">
                                        <div className="h-2 bg-arl-primary rounded-full w-2/3"></div>
                                    </div>
                                    <div className="font-semibold">{c.spend}</div>
                                </td>

                                {/* LAST RENTAL */}
                                <td className="p-3">{c.lastRental}</td>

                                {/* STATUS */}
                                <td className="p-3">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs ${c.status === "Active"
                                                ? "bg-blue-100 text-blue-600"
                                                : "bg-gray-200 text-gray-500"
                                            }`}
                                    >
                                        {c.status}
                                    </span>
                                </td>

                                {/* ACTION */}
                                <td className="p-3">
                                    <button className="px-3 py-1 bg-gray-100 rounded-lg text-sm hover:bg-gray-200">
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

/* REUSABLE STAT CARD */
function StatCard({ title, value, icon }) {
    return (
        <div className="bg-white rounded-2xl shadow-soft p-4 flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 text-xl">
                {icon}
            </div>
            <div>
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm text-gray-500">{title}</div>
            </div>
        </div>
    );
}