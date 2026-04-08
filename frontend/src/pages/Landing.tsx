import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* NAVBAR */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-bold">POS System</h1>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => navigate("/login")}>
            Login
          </Button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="flex flex-col items-center justify-center text-center flex-1 px-6">
        <h2 className="text-4xl font-bold mb-4">
          Simple & Powerful POS System
        </h2>

        <p className="text-gray-600 max-w-xl mb-6">
          Manage sales, track inventory, and control your business in one
          clean dashboard built for speed and simplicity.
        </p>

        <Button onClick={() => navigate("/login")}>
          Get Started
        </Button>
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-4 p-6 bg-white">
        <Card>
          <h3 className="font-bold mb-2">Fast Checkout</h3>
          <p className="text-gray-600 text-sm">
            Lightning fast POS cart system for smooth transactions.
          </p>
        </Card>

        <Card>
          <h3 className="font-bold mb-2">Inventory Control</h3>
          <p className="text-gray-600 text-sm">
            Track products and stock levels in real time.
          </p>
        </Card>

        <Card>
          <h3 className="font-bold mb-2">Sales Reports</h3>
          <p className="text-gray-600 text-sm">
            Monitor daily, weekly, and monthly performance.
          </p>
        </Card>
      </div>

      {/* FOOTER */}
      <div className="text-center p-4 text-sm text-gray-500">
        © {new Date().getFullYear()} POS System. All rights reserved.
      </div>
    </div>
  );
}