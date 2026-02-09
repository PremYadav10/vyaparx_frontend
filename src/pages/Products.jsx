import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Products = () => {
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [search, setSearch] = useState("");

  /* LOAD FILTER DATA */
  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  /* LOAD PRODUCTS */
  useEffect(() => {
    fetchProducts();
  }, [category, brand, search]);

  const fetchProducts = async () => {
    const res = await api.get(
      `/products?category=${category}&brand=${brand}&search=${search}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setProducts(res.data);
  };

  const fetchCategories = async () => {
    const res = await api.get("/stock/categories", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCategories(res.data);
  };

  const fetchBrands = async () => {
    const res = await api.get("/products/brands", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setBrands(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Products</h1>

          <Link
            to="/products/add"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + Add Product
          </Link>
        </div>

        {/* FILTER ROW */}
        <div className="bg-white p-4 rounded shadow mb-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">All Categories</option>
            {categories.map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">All Brands</option>
            {brands.map((b, i) => (
              <option key={i} value={b}>{b}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded md:col-span-2"
          />
        </div>

        {/* PRODUCTS TABLE */}
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2 text-left">Name</th>
                <th className="border p-2">Category</th>
                <th className="border p-2">Brand</th>
                <th className="border p-2">Stock</th>
                <th className="border p-2">Price</th>
                <th className="border p-2">GST</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="border p-2">{p.product_name}</td>
                  <td className="border p-2">{p.category}</td>
                  <td className="border p-2">{p.brand}</td>
                  <td className="border p-2">{p.stock}</td>
                  <td className="border p-2">₹{p.selling_price}</td>
                  <td className="border p-2">{p.gst_percent}%</td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-gray-500">
                    No products found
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

export default Products;
