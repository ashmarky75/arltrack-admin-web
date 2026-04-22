import { useState } from "react";

export default function Settings() {
    const [form, setForm] = useState({
        name: "Admin User",
        email: "admin@email.com",
        company: "ARL Car Rental",
        currency: "PHP",
        notifications: true,
        darkMode: false,
    });

    const update = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        console.log("Saved:", form);
        alert("Settings saved!");
    };

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

            {/* HEADER */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <p className="text-sm text-gray-500">
                    Manage your system preferences
                </p>
            </div>

            {/* PROFILE */}
            <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                <h2 className="font-semibold text-gray-700">👤 Profile</h2>

                <div className="grid md:grid-cols-2 gap-4">
                    <Input label="Full Name" value={form.name} onChange={(v) => update("name", v)} />
                    <Input label="Email" value={form.email} onChange={(v) => update("email", v)} />
                </div>

                <Select
                    label="User Role"
                    value={form.role}
                    options={["Owner", "Admin", "Manager", "Staff"]}
                    onChange={(v) => update("role", v)}
                />
            </div>

            {/* SYSTEM */}
            <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                <h2 className="font-semibold text-gray-700">⚙️ System</h2>

                <div className="grid md:grid-cols-2 gap-4">
                    <Select
                        label="Currency"
                        value={form.currency}
                        options={["PHP", "USD", "EUR"]}
                        onChange={(v) => update("currency", v)}
                    />

                    <Toggle
                        label="Enable Notifications"
                        checked={form.notifications}
                        onChange={(v) => update("notifications", v)}
                    />
                </div>
            </div>

            {/* SECURITY */}
            <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                <h2 className="font-semibold text-gray-700">🔐 Security</h2>

                <Input label="New Password" type="password" />
                <Input label="Confirm Password" type="password" />
            </div>

            {/* APPEARANCE */}
            <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
                <h2 className="font-semibold text-gray-700">🎨 Appearance</h2>

                <Toggle
                    label="Dark Mode"
                    checked={form.darkMode}
                    onChange={(v) => update("darkMode", v)}
                />
            </div>

            {/* SAVE BUTTON */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-xl shadow"
                >
                    Save Changes
                </button>
            </div>
        </div>
    );
}

/* ── REUSABLE COMPONENTS ── */

function Input({ label, value, onChange, type = "text" }) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">
                {label}
            </label>
            <input
                type={type}
                value={value || ""}
                onChange={(e) => onChange && onChange(e.target.value)}
                className="border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
        </div>
    );
}

function Select({ label, value, options, onChange }) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">
                {label}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            >
                {options.map((opt) => (
                    <option key={opt}>{opt}</option>
                ))}
            </select>
        </div>
    );
}

function Toggle({ label, checked, onChange }) {
    return (
        <div className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span className="text-sm text-gray-700">{label}</span>
            <button
                onClick={() => onChange(!checked)}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition ${checked ? "bg-teal-600" : "bg-gray-300"
                    }`}
            >
                <div
                    className={`bg-white w-4 h-4 rounded-full shadow transform transition ${checked ? "translate-x-6" : ""
                        }`}
                />
            </button>
        </div>
    );
}