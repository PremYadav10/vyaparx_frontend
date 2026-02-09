import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

const Settings = () => {
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    shop_name: "",
    gst_number: "",
    mobile: "",
    address: "",
    logo: ""
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const res = await api.get("/users/shop-profile", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setForm(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveSettings = async () => {
    try {
      await api.put("/users/shop-profile", form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Settings saved successfully");
    } catch {
      alert("Failed to save settings");
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen flex justify-center">
        <div className="bg-white p-6 rounded shadow w-full max-w-xl">
          <h1 className="text-xl font-bold mb-4">Shop Settings</h1>

          <div className="space-y-4">
            <input
              name="shop_name"
              placeholder="Shop Name"
              value={form.shop_name}
              onChange={handleChange}
              className="border px-3 py-2 rounded w-full"
            />

            <input
              name="gst_number"
              placeholder="GST Number"
              value={form.gst_number || ""}
              onChange={handleChange}
              className="border px-3 py-2 rounded w-full"
            />

            <input
              name="mobile"
              placeholder="Mobile"
              value={form.mobile}
              onChange={handleChange}
              className="border px-3 py-2 rounded w-full"
            />

            <textarea
              name="address"
              placeholder="Shop Address"
              value={form.address || ""}
              onChange={handleChange}
              className="border px-3 py-2 rounded w-full"
              rows="3"
            />

            {/* Logo (Phase-1: URL / filename) */}
            <input
              name="logo"
              placeholder="Logo URL / filename"
              value={form.logo || ""}
              onChange={handleChange}
              className="border px-3 py-2 rounded w-full"
            />
          </div>

          <button
            onClick={saveSettings}
            className="mt-6 w-full bg-blue-600 text-white py-2 rounded"
          >
            Save Settings
          </button>
        </div>
      </div>
    </>
  );
};

export default Settings;
