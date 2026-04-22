// Placeholder audit log entries — replace with Firestore data when Firebase is connected
// Placeholder audit log entries — simulating real multi-user activity
const PLACEHOLDER_AUDIT_LOGS = [
    {
        id: 1,
        user: "Admin User",
        role: "admin",
        action: "Deleted vehicle record",
        target: "Vehicle #V-204",
        timestamp: "Apr 22, 2026 · 2:15 PM",
        type: "delete"
    },
    {
        id: 2,
        user: "Admin User",
        role: "admin",
        action: "Updated booking status",
        target: "Booking #1042 → Confirmed",
        timestamp: "Apr 22, 2026 · 11:30 AM",
        type: "update"
    },
    {
        id: 3,
        user: "Juan dela Cruz",
        role: "customer",
        action: "Created account",
        target: "Web registration",
        timestamp: "Apr 22, 2026 · 10:10 AM",
        type: "create"
    },
    {
        id: 4,
        user: "Maria Santos",
        role: "customer",
        action: "Booked a vehicle",
        target: "Booking #1043 · Toyota Vios",
        timestamp: "Apr 22, 2026 · 9:45 AM",
        type: "create"
    },
    {
        id: 5,
        user: "Staff User",
        role: "staff",
        action: "Approved booking",
        target: "Booking #1041",
        timestamp: "Apr 21, 2026 · 5:20 PM",
        type: "update"
    },
    {
        id: 6,
        user: "System",
        role: "system",
        action: "Sent email notification",
        target: "Booking confirmation to Maria Santos",
        timestamp: "Apr 21, 2026 · 5:21 PM",
        type: "system"
    },
    {
        id: 7,
        user: "Admin User",
        role: "admin",
        action: "Exported report",
        target: "Monthly Revenue Report",
        timestamp: "Apr 21, 2026 · 3:50 PM",
        type: "export"
    },
    {
        id: 8,
        user: "Juan dela Cruz",
        role: "customer",
        action: "Logged in",
        target: "Website session",
        timestamp: "Apr 21, 2026 · 2:10 PM",
        type: "auth"
    },
    {
        id: 9,
        user: "Staff User",
        role: "staff",
        action: "Updated fleet details",
        target: "Toyota Vios · Plate: ABC-1234",
        timestamp: "Apr 20, 2026 · 1:22 PM",
        type: "update"
    },
    {
        id: 10,
        user: "System",
        role: "system",
        action: "Auto-cancelled booking",
        target: "Booking #1038 (no payment)",
        timestamp: "Apr 20, 2026 · 12:00 PM",
        type: "system"
    }
];

const typeBadge = {
    delete: "bg-red-100 text-red-600",
    update: "bg-blue-100 text-blue-600",
    create: "bg-green-100 text-green-600",
    export: "bg-yellow-100 text-yellow-700",
    auth: "bg-gray-100 text-gray-500",
    system: "bg-purple-100 text-purple-600",
};

export default function AuditLog() {
    return (
        <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="mb-6">
            </div>

            {/* Log Table */}
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                <table className="w-full text-sm font-sans">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Admin</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Action</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Target</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Type</th>
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Timestamp</th>
                        </tr>
                    </thead>
                    <tbody>
                        {PLACEHOLDER_AUDIT_LOGS.map((log, i) => (
                            <tr
                                key={log.id}
                                className={`border-b border-gray-50 last:border-0 hover:bg-arl-light/50 transition-colors ${i % 2 === 0 ? "" : "bg-gray-50/30"
                                    }`}
                            >
                                <td className="px-5 py-3.5">
                                    <div className="font-medium text-arl-dark">{log.user}</div>
                                    <div className="text-xs text-gray-400 capitalize">{log.role}</div>
                                </td>
                                <td className="px-5 py-3.5 text-gray-700">{log.action}</td>
                                <td className="px-5 py-3.5 text-gray-500">{log.target}</td>
                                <td className="px-5 py-3.5">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${typeBadge[log.type]}`}>
                                        {log.type}
                                    </span>
                                </td>
                                <td className="px-5 py-3.5 text-gray-400 text-xs">{log.timestamp}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}