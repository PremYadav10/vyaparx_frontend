import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./pages/Products.jsx";
import AddProduct from "./pages/AddProduct.jsx";
import Purchase from "./pages/Purchase.jsx";
import Sale from "./pages/Sale.jsx";
import StockHistory from "./pages/StockHistory.jsx";
import Billing from "./pages/Billing.jsx";
import Invoices from "./pages/Invoices.jsx";
import ViewInvoice from "./pages/ViewInvoice.jsx";
import InvoicePrint from "./pages/InvoicePrint.jsx";
import Settings from "./pages/Settings.jsx";
import Reports from "./pages/Reports.jsx";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
  path="/products"
  element={
    <ProtectedRoute>
      <Products />
    </ProtectedRoute>
  }
/>


<Route
  path="/products/add"
  element={
    <ProtectedRoute>
      <AddProduct />
    </ProtectedRoute>
  }
/>


<Route
  path="/purchase"
  element={
    <ProtectedRoute>
      <Purchase />
    </ProtectedRoute>
  }
/>

<Route
  path="/sale"
  element={
    <ProtectedRoute>
      <Sale />
    </ProtectedRoute>
  }
/>

<Route
  path="/stock-history"
  element={
    <ProtectedRoute>
      <StockHistory />
    </ProtectedRoute>
  }
/>

<Route
  path="/billing"
  element={
    <ProtectedRoute>
      <Billing />
    </ProtectedRoute>
  }
/>

<Route
  path="/invoices"
  element={
    <ProtectedRoute>
      <Invoices />
    </ProtectedRoute>
  }
/>

<Route
  path="/invoices/:id"
  element={
    <ProtectedRoute>
      <ViewInvoice />
    </ProtectedRoute>
  }
/>

<Route
  path="/invoices/:id/print"
  element={
    <ProtectedRoute>
      <InvoicePrint />
    </ProtectedRoute>
  }
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>

<Route
  path="/reports"
  element={
    <ProtectedRoute>
      <Reports />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
