import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Billing = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  /* ======================
     INVOICE TYPE
  ====================== */
  const [invoiceType, setInvoiceType] = useState("gst"); // gst | non-gst
  const [gstMode, setGstMode] = useState("inclusive"); // inclusive | exclusive

  /* ======================
     CUSTOMER
  ====================== */
  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    address:""
  });

  /* ======================
     CATEGORY & PRODUCTS
  ====================== */
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  /* ======================
     SELECTED PRODUCT
  ====================== */
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [qty, setQty] = useState("");
  const [rate, setRate] = useState("");

  /* ======================
     BILL ITEMS
  ====================== */
  const [items, setItems] = useState([]);

  /* ======================
     LOAD CATEGORIES
  ====================== */
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get("/stock/categories", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCategories(res.data);
  };

  /* ======================
     LOAD PRODUCTS
  ====================== */
  useEffect(() => {
    if (category) fetchProducts();
    else setProducts([]);
  }, [category, search]);

  const fetchProducts = async () => {
    const res = await api.get(
      `/stock/products?category=${category}&search=${search}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setProducts(res.data);
  };

  /* ======================
     REMOVE ITEM
  ====================== */
  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  /* ======================
     ADD ITEM
  ====================== */
  const addItem = () => {
    if (!selectedProduct || !qty || !rate) {
      alert("Select product, price and quantity");
      return;
    }
    console.log("selected ",selectedProduct.gst_percent);
    
    const quantity = Number(qty);
    const enteredRate = Number(rate);
    const gstPercent = Number(selectedProduct.gst_percent || 0);

    let taxableRate = enteredRate;
    let gstAmount = 0;
    let total = 0;

    if (invoiceType === "gst") {
      if (gstMode === "inclusive") {
        taxableRate = (enteredRate * 100) / (100 + gstPercent);
        gstAmount = enteredRate - taxableRate;
        total = enteredRate * quantity;
      } else {
        gstAmount = (taxableRate * gstPercent) / 100;
        total = (taxableRate + gstAmount) * quantity;
      }
    } else {
      // NON-GST BILL
      gstAmount = 0;
      total = enteredRate * quantity;
    }

    setItems([
      ...items,
      {
        product_id: selectedProduct.id,
        name: selectedProduct.product_name,
        quantity,
        rate: taxableRate.toFixed(2),
        gstAmount: (gstAmount * quantity).toFixed(2),
        total: total.toFixed(2),
        gstPercent: selectedProduct.gst_percent || 0
      }
    ]);

    setQty("");
    setRate("");
    setSelectedProduct(null);
  };

  /* ======================
     TOTALS
  ====================== */
  const subtotal = items.reduce(
    (sum, i) => sum + Number(i.rate) * Number(i.quantity),
    0
  );

  const gstTotal =
    invoiceType === "gst"
      ? items.reduce((sum, i) => sum + Number(i.gstAmount), 0)
      : 0;

  const grandTotal = subtotal + gstTotal;
console.log("items",items);

  /* ======================
     SAVE INVOICE
  ====================== */
  const saveInvoice = async () => {
    if (items.length === 0) {
      alert("Add at least one item");
      return;
    }

    try {
      await api.post(
        "/billing/create",
        {
          invoice_type: invoiceType,
          customer_name: customer.name,
          customer_mobile: customer.mobile,
          customer_address: customer.address,

          // items: items.map((i) => ({
          //   product_id: i.product_id,
          //   quantity: i.quantity,
          //   rate: i.rate
          // }))
          
          items: items.map((i) => ({
  product_id: i.product_id,
  quantity: i.quantity,
  rate: i.rate,
  gst_amount: i.gstAmount,
  gst_percent: i.gstPercent || 0,
  total: i.total
  
}))
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Invoice created successfully");
      setItems([]);
      setCustomer({ name: "", mobile: "", address: "" });
      navigate("/invoices");
    } catch (err) {
      alert(err.response?.data?.message || "Billing failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Billing</h1>

        {/* INVOICE TYPE */}
        <div className="bg-white p-4 rounded shadow mb-4 flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={invoiceType === "gst"}
              onChange={() => setInvoiceType("gst")}
            />
            GST Invoice
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={invoiceType === "non-gst"}
              onChange={() => setInvoiceType("non-gst")}
            />
            Non-GST Bill
          </label>
        </div>

        {/* GST MODE */}
        {invoiceType === "gst" && (
          <div className="bg-white p-4 rounded shadow mb-4 flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={gstMode === "inclusive"}
                onChange={() => setGstMode("inclusive")}
              />
              GST Inclusive
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={gstMode === "exclusive"}
                onChange={() => setGstMode("exclusive")}
              />
              GST Exclusive
            </label>
          </div>
        )}

        {/* CUSTOMER */}
        <div className="bg-white p-4 rounded shadow mb-4 grid md:grid-cols-2 gap-4">
          <input
            placeholder="Customer Name"
            value={customer.name}
            onChange={(e) =>
              setCustomer({ ...customer, name: e.target.value })
            }
            className="border px-3 py-2 rounded"
          />

          <input
            placeholder="Customer Mobile"
            value={customer.mobile}
            onChange={(e) =>
              setCustomer({ ...customer, mobile: e.target.value })
            }
            className="border px-3 py-2 rounded"
          />

          <input
            placeholder="Customer Address"
            value={customer.address}
            onChange={(e) =>
              setCustomer({ ...customer, address: e.target.value })
            }
            className="border px-3 py-2 rounded md:col-span-2"
          />
        </div>

        {/* PRODUCTS */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-4 rounded shadow md:col-span-2">
            <div className="flex gap-3 mb-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border px-3 py-2 rounded w-1/3"
              >
                <option value="">Select Category</option>
                {categories.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>

              <input
                placeholder="Search product"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border px-3 py-2 rounded w-2/3"
              />
            </div>

            {products.map((p) => (
              <div key={p.id} className="flex justify-between border-b py-2">
                <div>
                  <p className="font-medium">{p.product_name}</p>
                  <p className="text-sm text-gray-600">
                    GST {p.gst_percent}% | Stock {p.stock}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProduct(p)}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Select
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 rounded shadow">
            {selectedProduct ? (
              <>
                <h3 className="font-semibold mb-2">
                  {selectedProduct.product_name}
                </h3>

                <input
                  type="number"
                  placeholder="Selling Price"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  className="border px-3 py-2 rounded w-full mb-2"
                />

                <input
                  type="number"
                  placeholder="Quantity"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className="border px-3 py-2 rounded w-full mb-3"
                />

                <button
                  onClick={addItem}
                  className="w-full bg-green-600 text-white py-2 rounded"
                >
                  Add Item
                </button>
              </>
            ) : (
              <p className="text-gray-500 text-sm">Select product</p>
            )}
          </div>
        </div>

        {/* BILL PREVIEW */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">Invoice Items</h2>

          <table className="w-full border mb-4">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Product</th>
                <th className="border p-2">Qty</th>
                <th className="border p-2">Rate</th>
                <th className="border p-2">GST</th>
                <th className="border p-2">Total</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i, idx) => (
                <tr key={idx}>
                  <td className="border p-2">{i.name}</td>
                  <td className="border p-2">{i.quantity}</td>
                  <td className="border p-2">₹{i.rate}</td>
                  <td className="border p-2">₹{i.gstAmount}</td>
                  <td className="border p-2">₹{i.total}</td>
                  <td className="border p-2 text-center">
                    <button
                      onClick={() => removeItem(idx)}
                      className="text-red-600 font-bold"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-right">
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            {invoiceType === "gst" && <p>GST: ₹{gstTotal.toFixed(2)}</p>}
            <p className="font-bold text-lg">
              Grand Total: ₹{grandTotal.toFixed(2)}
            </p>
          </div>

          <button
            onClick={saveInvoice}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
          >
            Save Invoice
          </button>
        </div>
      </div>
    </>
  );
};

export default Billing;
