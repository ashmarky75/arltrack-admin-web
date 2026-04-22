import { useState } from "react";

export default function VehicleDocs() {
    const [beforePhotos, setBeforePhotos] = useState([]);
    const [afterPhotos, setAfterPhotos] = useState([]);

    const handleUpload = (e, type) => {
        const files = Array.from(e.target.files);
        const urls = files.map((file) => URL.createObjectURL(file));

        if (type === "before") setBeforePhotos((prev) => [...prev, ...urls]);
        else setAfterPhotos((prev) => [...prev, ...urls]);
    };

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

            {/* HEADER */}
            <div>
                <h1 className="text-2xl font-bold">Vehicle Documentation</h1>
                <p className="text-sm text-gray-500">
                    Track vehicle condition before and after rental
                </p>
            </div>

            {/* GRID */}
            <div className="grid md:grid-cols-2 gap-6">

                {/* BEFORE */}
                <PhotoSection
                    title="Before Trip"
                    photos={beforePhotos}
                    onUpload={(e) => handleUpload(e, "before")}
                />

                {/* AFTER */}
                <PhotoSection
                    title="After Trip"
                    photos={afterPhotos}
                    onUpload={(e) => handleUpload(e, "after")}
                />
            </div>

            {/* NOTES */}
            <div className="bg-white rounded-2xl p-5 border">
                <h3 className="font-semibold mb-2">📝 Notes / Damage Report</h3>
                <textarea
                    className="w-full border rounded-xl p-3 text-sm"
                    placeholder="Describe any damage or issues..."
                />
            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-3">
                <button className="px-4 py-2 rounded-xl border">
                    Mark as OK
                </button>
                <button className="px-4 py-2 rounded-xl bg-red-600 text-white">
                    Report Damage
                </button>
            </div>
        </div>
    );
}

/* ── PHOTO SECTION ── */
function PhotoSection({ title, photos, onUpload }) {
    return (
        <div className="bg-white rounded-2xl p-5 border space-y-4">
            <h3 className="font-semibold">{title}</h3>

            {/* UPLOAD */}
            <label className="block border-2 border-dashed rounded-xl p-6 text-center cursor-pointer hover:bg-gray-50">
                <input type="file" multiple hidden onChange={onUpload} />
                <p className="text-sm text-gray-500">Click to upload photos</p>
            </label>

            {/* PHOTOS */}
            <div className="grid grid-cols-3 gap-3">
                {photos.map((src, i) => (
                    <img
                        key={i}
                        src={src}
                        alt=""
                        className="w-full h-24 object-cover rounded-lg"
                    />
                ))}
            </div>
        </div>
    );
}