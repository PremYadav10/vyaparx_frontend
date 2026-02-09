import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Invoices = () => {
  const token = localStorage.getItem("token");

  const [invoices, setInvoices] = useState([]);
  const [filteredInvoices, setFilteredInvoices] = useState([]);

  /* FILTER STATES */
  const [search, setSearch] = useState("");
  const [invoiceType, setInvoiceType] = useState("all"); // all | gst | non-gst
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    const res = await api.get("/billing/invoices", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setInvoices(res.data);
    setFilteredInvoices(res.data);
  };

  /* DATE FORMAT */
  const formatDateTime = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);

    return date
      .toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      })
      .replace(",", "");
  };

  /* APPLY FILTERS */
  useEffect(() => {
    let data = [...invoices];

    // SEARCH (invoice no, customer, amount)
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((i) =>
        i.invoice_no?.toLowerCase().includes(q) ||
        i.customer_name?.toLowerCase().includes(q) ||
        String(i.grand_total).includes(q)
      );
    }

    // INVOICE TYPE
    if (invoiceType !== "all") {
      data = data.filter((i) => i.invoice_type === invoiceType);
    }

    // DATE RANGE
    if (fromDate) {
      data = data.filter(
        (i) => new Date(i.created_at) >= new Date(fromDate)
      );
    }

    if (toDate) {
      const end = new Date(toDate);
      end.setHours(23, 59, 59, 999);

      data = data.filter(
        (i) => new Date(i.created_at) <= end
      );
    }

    setFilteredInvoices(data);
  }, [search, invoiceType, fromDate, toDate, invoices]);

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Invoices</h1>

        {/* FILTER BAR */}
        <div className="bg-white p-4 rounded shadow mb-4 grid gap-4 md:grid-cols-4">
          {/* SEARCH */}
          <input
            placeholder="Search invoice / customer / amount"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          {/* INVOICE TYPE */}
          <select
            value={invoiceType}
            onChange={(e) => setInvoiceType(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="all">All Invoices</option>
            <option value="gst">GST</option>
            <option value="non-gst">Non-GST</option>
          </select>

          {/* FROM DATE */}
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          {/* TO DATE */}
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border px-3 py-2 rounded"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Invoice No</th>
                <th className="border p-2">Date</th>
                <th className="border p-2">Customer</th>
                <th className="border p-2">Type</th>
                <th className="border p-2">Total</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((inv) => (
                <tr style={{textAlign:"center"}} key={inv.id}>
                  <td className="border p-2">{inv.invoice_no}</td>
                  <td className="border p-2">
                    {formatDateTime(inv.created_at)}
                  </td>
                  <td className="border p-2">
                    {inv.customer_name || "Walk-in"}
                  </td>
                  <td className="border p-2 capitalize">
                    {inv.invoice_type?.toUpperCase() || "UNKNOWN"}
                  </td>
                  <td className="border p-2 font-semibold">
                    ₹{inv.grand_total}
                  </td>
                  <td className="border p-2">
                    <Link
                      to={`/invoices/${inv.id}`}
                      className="text-blue-600 font-medium"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-gray-500">
                    No invoices found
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

export default Invoices;
