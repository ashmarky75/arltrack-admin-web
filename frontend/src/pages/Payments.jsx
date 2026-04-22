import React from "react";

const payments = [
    {
        ref: "PAY-041",
        name: "Maria Santos",
        booking: "BK-2026-041",
        vehicle: "Veloz",
        total: "₱5,997",
        paid: "₱5,997",
        paidStatus: "Full",
        balance: "₱0",
        method: "GCash",
        proof: "Verified",
        date: "Mar 26, 2026",
    },
    {
        ref: "PAY-040",
        name: "Juan Dela Cruz",
        booking: "BK-2026-040",
        vehicle: "L300",
        total: "₱3,998",
        paid: "₱1,999",
        paidStatus: "Partial",
        balance: "₱1,999",
        method: "Maya",
        proof: "Verified",
        date: "Mar 25, 2026",
    },
    {
        ref: "PAY-039",
        name: "Ana Reyes",
        booking: "BK-2026-039",
        vehicle: "Wigo",
        total: "₱1,249",
        paid: "₱1,000",
        paidStatus: "Deposit",
        balance: "₱249",
        method: "GCash",
        proof: "Verified",
        date: "Mar 27, 2026",
    },
    {
        ref: "PAY-038",
        name: "Carlo Mendoza",
        booking: "BK-2026-038",
        vehicle: "S.PRESSO",
        total: "₱1,249",
        paid: "₱1,249",
        paidStatus: "Full",
        balance: "₱0",
        method: "Card",
        proof: "Verified",
        date: "Mar 23, 2026",
    },
    {
        ref: "PAY-037",
        name: "Rica Lim",
        booking: "BK-2026-037",
        vehicle: "Avanza",
        total: "₱3,998",
        paid: "₱0",
        paidStatus: "Deposit",
        balance: "₱3,998",
        method: "-",
        proof: "Rejected",
        date: "Mar 22, 2026",
    },
];

export default function Payments() {
    return (
        <div className="p-6 bg-arl-light min-h-screen space-y-6 font-sans">

            {/* TOP STATS */}
            <div className="grid grid-cols-4 gap-4">
                <StatCard icon="💰" value="₱87,400" label="Total Collected" />
                <StatCard icon="✅" value="22" label="Verified Payments" />
                <StatCard icon="⏳" value="5" label="Awaiting Review" />
                <StatCard icon="💳" value="₱18,240" label="Balance on Pickup" />
            </div>

            {/* FILTER BAR */}
            <div className="bg-white p-4 rounded-2xl shadow-soft flex flex-wrap gap-3 items-center">
                <input
                    type="text"
                    placeholder="🔍 Search by customer, ref, or method..."
                    className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-arl-primary"
                />

                <select className="px-3 py-2 border rounded-xl">
                    <option>All Proof Status</option>
                </select>

                <select className="px-3 py-2 border rounded-xl">
                    <option>All Methods</option>
                </select>

                <select className="px-3 py-2 border rounded-xl">
                    <option>All Types</option>
                </select>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="font-bold text-lg">
                        All Payment Records{" "}
                        <span className="text-gray-400 text-sm">(10 results)</span>
                    </h2>
                    <button className="px-4 py-2 border rounded-xl text-sm">
                        ↓ Export
                    </button>
                </div>

                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                            <th className="p-3 text-left">Ref #</th>
                            <th className="p-3 text-left">Customer</th>
                            <th className="p-3 text-left">Booking</th>
                            <th className="p-3 text-left">Total Fee</th>
                            <th className="p-3 text-left">Amount Paid</th>
                            <th className="p-3 text-left">Balance</th>
                            <th className="p-3 text-left">Method</th>
                            <th className="p-3 text-left">Proof</th>
                            <th className="p-3 text-left">Submitted</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {payments.map((p, i) => (
                            <tr key={i} className="border-t hover:bg-gray-50">

                                <td className="p-3 text-arl-primary font-semibold">
                                    {p.ref}
                                </td>

                                <td className="p-3">
                                    <div className="font-semibold">{p.name}</div>
                                    <div className="text-xs text-gray-400">
                                        {p.booking}
                                    </div>
                                </td>

                                <td className="p-3">{p.vehicle}</td>

                                <td className="p-3 font-semibold">{p.total}</td>

                                {/* PAID */}
                                <td className="p-3">
                                    <div className="font-semibold">{p.paid}</div>
                                    <span
                                        className={`text-xs px-2 py-1 rounded-full ${p.paidStatus === "Full"
                                                ? "bg-green-100 text-green-700"
                                                : p.paidStatus === "Partial"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-orange-100 text-orange-700"
                                            }`}
                                    >
                                        {p.paidStatus}
                                    </span>
                                </td>

                                {/* BALANCE */}
                                <td
                                    className={`p-3 font-semibold ${p.balance !== "₱0" ? "text-red-500" : "text-green-600"
                                        }`}
                                >
                                    {p.balance}
                                </td>

                                {/* METHOD */}
                                <td className="p-3">{p.method}</td>

                                {/* PROOF */}
                                <td className="p-3">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs ${p.proof === "Verified"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-600"
                                            }`}
                                    >
                                        {p.proof}
                                    </span>
                                </td>

                                <td className="p-3 text-gray-500">{p.date}</td>

                                <td className="p-3">
                                    <button className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200">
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

/* STAT CARD */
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