import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

const ViewInvoice = () => {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [invoice, setInvoice] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {
    const res = await api.get(`/billing/invoices/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    setInvoice(res.data.invoice);
    setItems(res.data.items);
  };

   const formatDateTime = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
};

  if (!invoice) return null;

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen flex justify-center">
        <div className="bg-white p-6 rounded shadow w-full max-w-2xl">
          <h1 className="text-xl font-bold mb-4">
            Invoice {invoice.invoice_no}
          </h1>

          <div className="mb-4 text-sm uppercase">
            <p>Date: {formatDateTime(invoice.created_at)}</p>
            
            <p>
              Customer: {invoice.customer_name || "Walk-in"}
            </p>
            {invoice.customer_mobile && (
              <p>Mobile: {invoice.customer_mobile}</p>
            )}
            {invoice.customer_address && (
              <p>Address: {invoice.customer_address}</p>
            )}
          </div>

          <table className="w-full border mb-4">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Product</th>
                <th className="border p-2">Qty</th>
                <th className="border p-2">Rate</th>
                <th className="border p-2">GST</th>
                <th className="border p-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i, idx) => (
                <tr key={idx}>
                  <td className="border p-2 uppercase">{i.product_name}</td>
                  <td className="border p-2">{i.quantity}</td>
                  <td className="border p-2">₹{i.rate}</td>
                  <td className="border p-2">₹{i.gst_amount}</td>
                  <td className="border p-2">₹{i.total}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-right space-y-1">
            <p>Subtotal: ₹{invoice.subtotal}</p>
            <p>GST: ₹{invoice.gst_total}</p>
            <p className="font-bold text-lg">
              Grand Total: ₹{invoice.grand_total}
            </p>
            
          </div>
          <button
  onClick={() => window.open(`/invoices/${invoice.id}/print`, "_blank")}
  className="mt-4 w-full bg-green-600 text-white py-2 rounded"
>
  Print Invoice
</button>

        </div>
        
      </div>
    </>
  );
};

export default ViewInvoice;
