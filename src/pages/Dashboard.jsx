import { Link } from "react-router-dom";

const Dashboard = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <img src="../../public/vyaparxlogo1.png" alt="vyaparX Logo" className="h-12 w-auto" />

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* View Products */}
          <Link
            to="/products"
            className="bg-white p-6 rounded shadow hover:shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              📦 View Products
            </h3>
            <p className="text-gray-600">
              See all available products & stock
            </p>
          </Link>

          {/* Add Product */}
          <Link
            to="/products/add"
            className="bg-white p-6 rounded shadow hover:shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              ➕ Add Product
            </h3>
            <p className="text-gray-600">
              Add new item to inventory
            </p>
          </Link>

          <Link
  to="/purchase"
  className="bg-white p-6 rounded shadow hover:shadow-md"
>
  <h3 className="text-lg font-bold mb-2">📥 Purchase Stock</h3>
  <p className="text-gray-600">
    Add incoming stock (supplier purchase)
  </p>
</Link>

<Link
  to="/sale"
  className="bg-white p-6 rounded shadow hover:shadow-md"
>
  <h3 className="text-lg font-bold mb-2">📤 Sale</h3>
  <p className="text-gray-600">
    Sell products & reduce stock
  </p>
</Link>

<Link
  to="/stock-history"
  className="bg-white p-6 rounded shadow hover:shadow-md"
>
  <h3 className="text-lg font-bold mb-2">📊 Stock History</h3>
  <p className="text-gray-600">
    View all stock transactions
  </p>
</Link>


          {/* Billing  */}
          <Link
            to="/billing"
            className="bg-white p-6 rounded shadow hover:shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              🧾 Billing
            </h3>
            <p className="text-gray-600">
              Create & manage bills
            </p>
          </Link>

          {/* View Invoices */}
          <Link
            to="/invoices"
            className="bg-white p-6 rounded shadow hover:shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              📄 View Invoices
            </h3>
            <p className="text-gray-600">
              See all generated invoices
            </p>
          </Link>

          {/* Settings */}
          <Link
            to="/settings"
            className="bg-white p-6 rounded shadow hover:shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              ⚙️ Settings
            </h3>
            <p className="text-gray-600">
              Manage your shop settings
            </p>
          </Link>

          {/* Reports */}
          <Link
            to="/reports"
            className="bg-white p-6 rounded shadow hover:shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              📊 Reports
            </h3>
            <p className="text-gray-600">
              View sales and inventory reports
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
