import { useState, useMemo } from "react";

export default function Inventory() {
    const [inventory, setInventory] = useState([
        { id: 1, part: "Engine Oil", category: "Engine", vehicle: "L300", condition: "good" },
        { id: 2, part: "Brake Pads", category: "Brakes", vehicle: "Innova", condition: "fair" },
        { id: 3, part: "Tail Light", category: "Electrical", vehicle: "Hi-Ace", condition: "damaged" },
    ]);

    const [search, setSearch] = useState("");
    const [condition, setCondition] = useState("all");
    const [open, setOpen] = useState(false);

    // FILTER
    const filtered = useMemo(() => {
        return inventory.filter((i) => {
            if (condition !== "all" && i.condition !== condition) return false;
            if (
                search &&
                !`${i.part} ${i.vehicle}`.toLowerCase().includes(search.toLowerCase())
            )
                return false;
            return true;
        });
    }, [inventory, search, condition]);

    // COUNTS
    const stats = {
        total: inventory.length,
        good: inventory.filter((i) => i.condition === "good").length,
        fair: inventory.filter((i) => i.condition === "fair").length,
        damaged: inventory.filter((i) => i.condition === "damaged").length,
    };

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

            {/* ── STATS ── */}
            <div className="grid md:grid-cols-4 gap-4">
                <StatCard title="Total Parts" value={stats.total} icon="📦" />
                <StatCard title="Good" value={stats.good} icon="✅" />
                <StatCard title="Fair" value={stats.fair} icon="⚠️" />
                <StatCard title="Damaged" value={stats.damaged} icon="🔴" />
            </div>

            {/* ── ALERTS ── */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm">
                <h3 className="font-semibold mb-3">🚨 Attention Required</h3>

                {inventory
                    .filter((i) => i.condition === "damaged")
                    .map((i) => (
                        <div
                            key={i.id}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50"
                        >
                            <span>🔴</span>
                            <div className="text-sm">
                                {i.part} — {i.vehicle}
                            </div>
                        </div>
                    ))}
            </div>

            {/* ── FILTER BAR ── */}
            <div className="flex flex-wrap gap-3 items-center">
                <input
                    className="border rounded-xl px-4 py-2 text-sm w-56 focus:ring-2 focus:ring-teal-500 outline-none"
                    placeholder="Search..."
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    className="border rounded-xl px-3 py-2 text-sm"
                    onChange={(e) => setCondition(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="damaged">Damaged</option>
                </select>

                <button
                    onClick={() => setOpen(true)}
                    className="ml-auto bg-teal-600 text-white px-4 py-2 rounded-xl shadow hover:bg-teal-700"
                >
                    + Add Part
                </button>
            </div>

            {/* ── TABLE ── */}
            <div className="bg-white rounded-2xl border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-100 text-gray-500 text-xs uppercase">
                        <tr>
                            <th className="text-left p-3">Part</th>
                            <th className="text-left p-3">Category</th>
                            <th className="text-left p-3">Vehicle</th>
                            <th className="text-left p-3">Condition</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((i) => (
                            <tr key={i.id} className="border-t hover:bg-gray-50">
                                <td className="p-3 font-medium">{i.part}</td>
                                <td className="p-3">{i.category}</td>
                                <td className="p-3">{i.vehicle}</td>
                                <td className="p-3">
                                    <ConditionBadge cond={i.condition} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ── MODAL ── */}
            {open && (
                <Modal onClose={() => setOpen(false)} onSave={setInventory} />
            )}
        </div>
    );
}

/* ── COMPONENTS ── */

function StatCard({ title, value, icon }) {
    return (
        <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
            <div className="text-xl">{icon}</div>
            <div>
                <div className="text-xl font-bold">{value}</div>
                <div className="text-xs text-gray-500">{title}</div>
            </div>
        </div>
    );
}

function ConditionBadge({ cond }) {
    const map = {
        good: "bg-green-100 text-green-600",
        fair: "bg-orange-100 text-orange-600",
        damaged: "bg-red-100 text-red-600",
    };

    return (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${map[cond]}`}>
            {cond}
        </span>
    );
}

function Modal({ onClose, onSave }) {
    const [form, setForm] = useState({
        part: "",
        category: "",
        vehicle: "",
        condition: "good",
    });

    const submit = () => {
        onSave((prev) => [...prev, { ...form, id: Date.now() }]);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
            <div className="bg-white p-6 rounded-2xl w-[400px] space-y-4">
                <h2 className="font-semibold">Add Part</h2>

                <input
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="Part"
                    onChange={(e) => setForm({ ...form, part: e.target.value })}
                />

                <input
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="Category"
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                />

                <input
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="Vehicle"
                    onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                />

                <select
                    className="w-full border rounded-lg px-3 py-2"
                    onChange={(e) => setForm({ ...form, condition: e.target.value })}
                >
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="damaged">Damaged</option>
                </select>

                <div className="flex gap-2 justify-end">
                    <button onClick={onClose} className="text-gray-500">
                        Cancel
                    </button>
                    <button
                        onClick={submit}
                        className="bg-teal-600 text-white px-4 py-2 rounded-lg"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}