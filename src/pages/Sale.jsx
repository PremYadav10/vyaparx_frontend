import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

const Sale = () => {
  const token = localStorage.getItem("token");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("");

  /* LOAD CATEGORIES */
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get("/stock/categories", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCategories(res.data);
  };

  /* LOAD PRODUCTS */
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

  /* SUBMIT SALE */
  const handleSave = async () => {
    if (!selectedProduct || !quantity) {
      alert("Select product and quantity");
      return;
    }

    if (Number(quantity) > selectedProduct.stock) {
      alert("Insufficient stock");
      return;
    }

    try {
      await api.post(
        "/stock/sale",
        {
          product_id: selectedProduct.id,
          quantity: Number(quantity)
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Sale saved");
      setQuantity("");
      setSelectedProduct(null);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Sale failed");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        {/* FILTER ROW */}
        <div className="bg-white p-4 rounded shadow mb-4 flex gap-4">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSelectedProduct(null);
            }}
            className="border px-3 py-2 rounded w-1/3"
          >
            <option value="">Select Category</option>
            {categories.map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Search product (optional)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded w-2/3"
          />
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* PRODUCT LIST */}
          <div className="bg-white p-4 rounded shadow md:col-span-2">
            <h3 className="font-semibold mb-3">Products</h3>

            {products.map((p) => (
              <div
                key={p.id}
                className="flex justify-between items-center border-b py-2"
              >
                <div>
                  <p className="font-medium">{p.product_name}</p>
                  <p className="text-sm text-gray-600">
                    Stock: {p.stock}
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

            {products.length === 0 && (
              <p className="text-gray-500 text-sm">
                No products found
              </p>
            )}
          </div>

          {/* SALE PANEL */}
          <div className="bg-white p-4 rounded shadow">
            {selectedProduct ? (
              <>
                <h3 className="font-semibold mb-2">
                  {selectedProduct.product_name}
                </h3>

                <p className="mb-2 text-sm">
                  Current Stock:{" "}
                  <span className="font-bold">
                    {selectedProduct.stock}
                  </span>
                </p>

                <input
                  type="number"
                  min="1"
                  placeholder="Enter sale quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="border px-3 py-2 rounded w-full mb-3"
                />

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedProduct(null);
                      setQuantity("");
                    }}
                    className="w-1/2 border px-3 py-2 rounded"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleSave}
                    className="w-1/2 bg-green-600 text-white px-3 py-2 rounded"
                  >
                    Save Sale
                  </button>
                </div>
              </>
            ) : (
              <p className="text-gray-500 text-sm">
                Select a product to make sale
              </p>
            )}
          </div>

        </div>
      </div>
    </>
  );
};

export default Sale;
