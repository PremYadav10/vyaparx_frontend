import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

const Reports = () => {
  const token = localStorage.getItem("token");

  const [daily, setDaily] = useState(null);
  const [monthly, setMonthly] = useState(null);

  /* ======================
     DAILY REPORT
  ====================== */
  const fetchDaily = async (date) => {
    if (!date) return;

    const res = await api.get(`/reports/daily?date=${date}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    setDaily(res.data);
  };

  /* ======================
     MONTHLY REPORT
  ====================== */
  const fetchMonthly = async (month, year) => {
    if (!month || !year) return;

    const res = await api.get(
      `/reports/monthly?month=${month}&year=${year}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setMonthly(res.data);
  };

  const renderSalesCards = (data) => {
    const gst = data.sales.find(s => s.invoice_type === "gst");
    const nonGst = data.sales.find(s => s.invoice_type === "non-gst");

    return (
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {/* GST */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">GST Sales</h3>
          <p>Bills: {gst?.total_bills || 0}</p>
          <p>Subtotal: ₹{gst?.subtotal || 0}</p>
          <p>GST: ₹{gst?.gst_total || 0}</p>
          <p className="font-bold">
            Total: ₹{gst?.grand_total || 0}
          </p>
        </div>

        {/* NON GST */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Non-GST Sales</h3>
          <p>Bills: {nonGst?.total_bills || 0}</p>
          <p className="font-bold">
            Total: ₹{nonGst?.grand_total || 0}
          </p>
        </div>

        {/* PROFIT */}
        <div className="bg-white p-4 rounded shadow border-l-4 border-green-600">
          <h3 className="font-semibold mb-2">Profit</h3>
          <p className="text-2xl font-bold text-green-600">
            ₹{data.profit || 0}
          </p>
        </div>
      </div>
    );
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Reports</h1>

        {/* ======================
            DAILY REPORT
        ====================== */}
        <div className="bg-gray-50 p-4 rounded shadow mb-8">
          <h2 className="font-semibold mb-3">📅 Daily Sales Report</h2>

          <input
            type="date"
            onChange={(e) => fetchDaily(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          {daily && renderSalesCards(daily)}
        </div>

        {/* ======================
            MONTHLY REPORT
        ====================== */}
        <div className="bg-gray-50 p-4 rounded shadow">
          <h2 className="font-semibold mb-3">📊 Monthly Sales Report</h2>

          <div className="flex gap-3 mb-3">
            <input
              type="number"
              placeholder="Month (1-12)"
              className="border px-3 py-2 rounded w-32"
              onChange={(e) =>
                fetchMonthly(
                  e.target.value,
                  new Date().getFullYear()
                )
              }
            />

            <input
              type="number"
              placeholder="Year"
              defaultValue={new Date().getFullYear()}
              className="border px-3 py-2 rounded w-32"
              onChange={(e) =>
                fetchMonthly(
                  new Date().getMonth() + 1,
                  e.target.value
                )
              }
            />
          </div>

          {monthly && renderSalesCards(monthly)}
        </div>
      </div>
    </>
  );
};

export default Reports;
