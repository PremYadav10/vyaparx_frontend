import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import html2pdf from "html2pdf.js";

const InvoicePrint = () => {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [invoice, setInvoice] = useState(null);
  const [items, setItems] = useState([]);
  const [shop, setShop] = useState(null);

  const invoiceRef = useRef();

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    const [invoiceRes, shopRes] = await Promise.all([
      api.get(`/billing/invoices/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      }),
      api.get("/users/shop-profile", {
        headers: { Authorization: `Bearer ${token}` }
      })
    ]);

    setInvoice(invoiceRes.data.invoice);
    setItems(invoiceRes.data.items);
    setShop(shopRes.data);
  };


  /* DOWNLOAD PDF */
  const downloadPDF = () => {
    const element = invoiceRef.current;

    const opt = {
      margin: 0.3,
      filename: `${invoice.invoice_no}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(element).save();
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

  if (!invoice || !shop) return null;

  const isGST = invoice.invoice_type === "gst";

  return (
    <div className="p-4">
      {/* ACTION BUTTONS */}
      <div className="flex gap-3 mb-4 print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Print
        </button>

        <button
          onClick={downloadPDF}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Download PDF
        </button>
      </div>

      {/* INVOICE CONTENT */}
      <div ref={invoiceRef} className="p-6 text-sm border">
        {/* SHOP HEADER */}
        <div className="text-center mb-4 uppercase">
          <h1 className="text-lg font-bold">{shop.shop_name}</h1>

          {isGST && shop.gst_number && (
            <p>GSTIN: {shop.gst_number}</p>
          )}

          <p>Mobile: {shop.mobile}</p>
          <p>Address: {shop.address}</p>

          <hr className="my-2" />
          <h2 className="font-semibold">
            {isGST ? "TAX INVOICE" : "BILL / CASH MEMO"}
          </h2>

          {isGST && (
            <p className="italic text-xs mt-1">
              * All prices are inclusive of GST unless mentioned otherwise.
            </p>
          )}
        </div>

        {/* INVOICE INFO */}
        <div className="mb-5 flex justify-between uppercase">
          <div>
            <p><b>Customer :</b> {invoice.customer_name || "Walk-in"}</p>
          {invoice.customer_mobile && (
            <p><b>Mobile :</b> {invoice.customer_mobile}</p>
          )}
          {invoice.customer_address && (
            <p><b>Address :</b> {invoice.customer_address}</p>
          )}
          </div>
          <div>
            <p><b>Invoice No :</b> {invoice.invoice_no}</p>
          <p>
  <b>Date :</b> {formatDateTime(invoice.created_at)}
</p>
          </div>
        </div>

        {/* ITEMS */}
        <table className="w-full border text-xs mb-3 uppercase">
          <thead>
            <tr>
              <th className="border p-1">Product</th>
              <th className="border p-1">Qty</th>
              <th className="border p-1">Rate</th>
              {isGST && <th className="border p-1">GST</th>}
              <th className="border p-1">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i, idx) => (
              <tr key={idx}>
                <td className="border p-1">{i.product_name}</td>
                <td className="border p-1 text-center">{i.quantity}</td>
                <td className="border p-1 text-right">₹{i.rate}</td>
                {isGST && (
                  <td className="border p-1 text-right">
                    ₹{i.gst_amount}
                  </td>
                )}
                <td className="border p-1 text-right">₹{i.total}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* TOTALS */}
        <div className="text-right uppercase">
          <p>Subtotal: ₹{invoice.subtotal}</p>

          {isGST && (
            <p>GST: ₹{invoice.gst_total}</p>
          )}

          <p className="font-bold">
            Grand Total: ₹{invoice.grand_total}
          </p>
        </div>

        <hr className="my-4" />

        {/* TERMS & CONDITIONS */}
        <div className="text-xs mt-3">
          <h3 className="font-semibold mb-1">Terms & Conditions:</h3>
          <ol className="list-decimal ml-4 space-y-1">
            <li>Sold goods will not be returned under any circumstances.</li>
            <li>The seller is not responsible for damage caused by breakage or water.</li>
            <li>Warranty is valid as per the company's terms.</li>
            <li>
              In case of defect, customer must approach authorized service center.
            </li>
            <li>
              Purchasing this product confirms you have read and agreed to these terms.
            </li>
          </ol>
        </div>

        {/* SIGNATURE SECTION */}
        <div className="flex justify-between mt-10 text-xs">
          <div>
          </div>

          <div className="text-right">
            <p>For {shop.shop_name}</p>
            <div className="mt-6  w-40 ml-auto"></div>
            <p className="mt-1">Authorized Signature</p>
          </div>
        </div>

        <hr className="my-3" />
        <p className="text-center">
          Thank you for shopping with us!
        </p>
      </div>
    </div>
  );
};

export default InvoicePrint;
