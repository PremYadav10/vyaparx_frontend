import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

const StockHistory = () => {
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [history, setHistory] = useState([]);

  const [productId, setProductId] = useState("");
  const [type, setType] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchHistory();
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [productId, type, from, to]);

  const fetchProducts = async () => {
    const res = await api.get("/products", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setProducts(res.data);
  };

  const fetchHistory = async () => {
    const res = await api.get(
      `/stock/history?product_id=${productId}&type=${type}&from=${from}&to=${to}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setHistory(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Stock History</h1>

        {/* FILTERS */}
        <div className="bg-white p-4 rounded shadow mb-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">All Products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.product_name}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">All Types</option>
            <option value="PURCHASE">Purchase</option>
            <option value="SALE">Sale</option>
          </select>

          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="border px-3 py-2 rounded"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Date</th>
                <th className="border p-2">Product</th>
                <th className="border p-2">Category</th>
                <th className="border p-2">Type</th>
                <th className="border p-2">Qty</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id}>
                  <td className="border p-2">
                    {new Date(h.created_at).toLocaleString()}
                  </td>
                  <td className="border p-2">{h.product_name}</td>
                  <td className="border p-2">{h.category}</td>
                  <td
                    className={`border p-2 font-semibold ${
                      h.type === "PURCHASE"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {h.type}
                  </td>
                  <td className="border p-2">{h.quantity}</td>
                </tr>
              ))}

              {history.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default StockHistory;
