import { useState, useRef, useEffect } from "react";

// Placeholder admin data — swap with Firebase Auth user when ready
const PLACEHOLDER_ADMIN = {
  name: "Admin User",
  email: "admin@arlcarrental.com",
  role: "Super Admin",
  avatar: null, // set to image URL when available
};

// Placeholder user logs — swap with Firestore data when ready
const PLACEHOLDER_USER_LOGS = [
  { id: 1, action: "Logged in", timestamp: "Today, 9:02 AM", ip: "192.168.1.1" },
  { id: 2, action: "Exported report", timestamp: "Today, 8:45 AM", ip: "192.168.1.1" },
  { id: 3, action: "Updated booking #1042", timestamp: "Yesterday, 4:30 PM", ip: "192.168.1.1" },
  { id: 4, action: "Logged in", timestamp: "Yesterday, 8:10 AM", ip: "192.168.1.1" },
  { id: 5, action: "Deleted vehicle record", timestamp: "Apr 20, 2:15 PM", ip: "192.168.1.1" },
];

const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-arl-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

const LogIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-arl-primary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const getFormattedDate = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

export default function Header({ title = "Dashboard", onExport, onNewBooking }) {
  const [hasNotifications, setHasNotifications] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("info");
  const dropdownRef = useRef(null);

  const admin = PLACEHOLDER_ADMIN;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = admin.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <header className="w-full bg-white border-b border-gray-100 shadow-soft px-6 py-4 relative z-50">
      <div className="flex items-center justify-between">
        {/* Left: Title + Date */}
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-arl-dark font-sans leading-tight">{title}</h1>
          <p className="text-sm text-gray-400 font-sans mt-0.5">{getFormattedDate()}</p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <button
            onClick={() => setHasNotifications(false)}
            className="relative w-10 h-10 flex items-center justify-center rounded-full bg-arl-light border border-gray-200 hover:bg-gray-100 transition-colors duration-200"
            aria-label="Notifications"
          >
            <BellIcon />
            {hasNotifications && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
            )}
          </button>

          <div className="w-px h-6 bg-gray-200" />

          {/* New Booking */}
          <button
            onClick={onNewBooking}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-arl-primary text-white text-sm font-semibold font-sans hover:bg-opacity-90 active:scale-95 transition-all duration-200 shadow-sm"
          >
            <PlusIcon />
            New Booking
          </button>

          <div className="w-px h-6 bg-gray-200" />

          {/* Admin Profile Button */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full border border-gray-200 hover:bg-arl-light transition-all duration-200"
            >
              {/* Avatar */}
              <div className="w-8 h-8 rounded-full bg-arl-primary flex items-center justify-center text-white text-xs font-bold font-sans flex-shrink-0">
                {admin.avatar ? (
                  <img src={admin.avatar} alt={admin.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  initials
                )}
              </div>
              <div className="flex flex-col items-start">
                <span className="text-xs font-semibold text-arl-dark font-sans leading-none">{admin.name}</span>
                <span className="text-xs text-gray-400 font-sans leading-none mt-0.5">{admin.role}</span>
              </div>
              {/* Chevron */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`w-4 h-4 text-gray-400 ml-1 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden">
                {/* Profile Header */}
                <div className="bg-arl-primary px-5 py-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold font-sans flex-shrink-0">
                    {initials}
                  </div>
                  <div>
                    <p className="text-white font-semibold font-sans text-sm">{admin.name}</p>
                    <p className="text-white/70 font-sans text-xs">{admin.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-white/20 text-white text-xs rounded-full font-sans">
                      {admin.role}
                    </span>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100">
                  {["info", "logs"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2.5 text-xs font-semibold font-sans capitalize transition-colors duration-150 ${activeTab === tab
                          ? "text-arl-primary border-b-2 border-arl-primary"
                          : "text-gray-400 hover:text-gray-600"
                        }`}
                    >
                      {tab === "info" ? "Profile Info" : "My Activity"}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="px-5 py-4">
                  {activeTab === "info" ? (
                    <div className="flex flex-col gap-3">
                      <div>
                        <p className="text-xs text-gray-400 font-sans">Full Name</p>
                        <p className="text-sm font-medium text-arl-dark font-sans">{admin.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-sans">Email</p>
                        <p className="text-sm font-medium text-arl-dark font-sans">{admin.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-sans">Role</p>
                        <p className="text-sm font-medium text-arl-dark font-sans">{admin.role}</p>
                      </div>
                      <div className="pt-1 border-t border-gray-100">
                        <p className="text-xs text-gray-300 font-sans italic">
                          Firebase Auth not yet connected — showing placeholder data.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <p className="text-xs text-gray-400 font-sans mb-1">Recent activity for your account</p>
                      {PLACEHOLDER_USER_LOGS.map((log) => (
                        <div key={log.id} className="flex items-start gap-2.5 py-2 border-b border-gray-50 last:border-0">
                          <div className="mt-0.5 flex-shrink-0">
                            <LogIcon />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-arl-dark font-sans truncate">{log.action}</p>
                            <p className="text-xs text-gray-400 font-sans">{log.timestamp} · {log.ip}</p>
                          </div>
                        </div>
                      ))}
                      <p className="text-xs text-gray-300 font-sans italic mt-1">
                        Firestore not yet connected — showing placeholder logs.
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                  <button className="text-xs font-medium text-gray-500 font-sans hover:text-arl-primary transition-colors">
                    Edit Profile
                  </button>
                  <button className="text-xs font-semibold text-red-500 font-sans hover:text-red-600 transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}