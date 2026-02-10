import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* ================= HEADER ================= */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* <h1 className="text-2xl font-bold text-blue-600">vyaparX</h1> */}
            <img
              src="/vyaparxlogo1.png"
              alt="vyaparX Logo"
              className="h-12 w-auto"
            />
          <Link
            to="/login"
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
          >
            Login
          </Link>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Smart Billing & Inventory Software
              <br />
              for Local Shops
            </h2>

            <p className="text-lg text-gray-600 mb-6">
              vyaparX helps shop owners manage GST billing, stock,
              and daily sales reports with ease.
              Designed specially for mobile shops and small businesses.
            </p>

            <ul className="space-y-3 text-gray-700 text-lg">
              <li>✔ GST & Non-GST Invoices</li>
              <li>✔ Inventory & Stock Tracking</li>
              <li>✔ Daily / Monthly Sales Reports</li>
              <li>✔ Simple, Fast & Reliable</li>
            </ul>
          </div>

          <div className="flex justify-center">
            <img
              src="/vyaparx.png"
              alt="Billing Software"
              className="rounded shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything Your Shop Needs
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded shadow">
              <img
                src="/gstnongst.png"
                className="mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2">
                GST & Non-GST Billing
              </h3>
              <p className="text-gray-600">
                Create professional invoices with GST inclusive or exclusive pricing.
              </p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <img
                src="/invetory.png"
                className="mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2">
                Inventory Management
              </h3>
              <p className="text-gray-600">
                Track stock automatically on every sale or purchase.
              </p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <img
                src="/salesreport.png"
                className="mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2">
                Sales & Profit Reports
              </h3>
              <p className="text-gray-600">
                View daily and monthly sales summary with profit insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            How vyaparX Works
          </h2>

          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-3">1</div>
              <p className="text-lg font-semibold">Login</p>
              <p className="text-gray-600">
                Secure login for your shop.
              </p>
            </div>

            <div>
              <div className="text-4xl font-bold text-blue-600 mb-3">2</div>
              <p className="text-lg font-semibold">Create Bills</p>
              <p className="text-gray-600">
                Generate GST or non-GST invoices easily.
              </p>
            </div>

            <div>
              <div className="text-4xl font-bold text-blue-600 mb-3">3</div>
              <p className="text-lg font-semibold">Track Reports</p>
              <p className="text-gray-600">
                Monitor sales, stock, and profits in real time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT / CTA ================= */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Want this system for your shop?
            </h2>

            <p className="text-lg mb-6">
              vyaparX is currently available as a private system.
              If you want a billing & inventory solution like this
              for your business, contact us.
            </p>
          </div>

          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-4">Contact Details</h3>

            <p><b>Name:</b> Prem Kumar Yadav</p>
            <p><b>Email:</b> premkumaryadav9993@gmail.com</p>
            <p><b>Mobile:</b> 9893432019</p>
            <a
              href="https://premkumaryadav.netlify.app/"  
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View Portfolio
            </a>

            <p className="text-sm text-gray-500 mt-4">
              * We can customize vyaparX as per your shop needs.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm">
          © {new Date().getFullYear()} vyaparX · Built for local businesses
        </div>
      </footer>
    </div>
  );
};

export default Home;
