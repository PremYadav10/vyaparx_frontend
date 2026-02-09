import { useState } from "react";
import api from "../services/api";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const AddProduct = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    product_name: "",
    category: "",
    brand: "",
    purchase_price: "",
    selling_price: "",
    gst_percent: "",
    stock: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/products", form, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      alert("Product added successfully");
      navigate("/products");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add product");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded shadow w-full max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">Add New Product</h2>

          {/* BASIC INFO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              label="Product Name"
              name="product_name"
              onChange={handleChange}
            />

            <Input
              label="Category"
              name="category"
              onChange={handleChange}
            />

            <Input
              label="Brand"
              name="brand"
              onChange={handleChange}
            />
          </div>

          {/* PRICING */}
          <h3 className="font-semibold mb-2 mt-4">Pricing</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              label="Purchase Price"
              name="purchase_price"
              type="number"
              onChange={handleChange}
            />

            <Input
              label="Selling Price"
              name="selling_price"
              type="number"
              onChange={handleChange}
            />
          </div>

          {/* TAX & STOCK */}
          <h3 className="font-semibold mb-2 mt-4">Tax & Stock</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Input
              label="GST %"
              name="gst_percent"
              type="number"
              onChange={handleChange}
            />

            <Input
              label="Opening Stock"
              name="stock"
              type="number"
              onChange={handleChange}
            />
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="w-1/2 border px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-1/2 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddProduct;
