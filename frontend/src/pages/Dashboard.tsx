import DashboardLayout from "../layouts/DashboardLayout";
import Card from "../components/ui/Card";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-black">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <p className="text-gray-500">Total Sales</p>
          <h2 className="text-xl font-bold text-black">₱0.00</h2>
        </Card>

        <Card>
          <p className="text-gray-500">Transactions</p>
          <h2 className="text-xl font-bold text-black">0</h2>
        </Card>

        <Card>
          <p className="text-gray-500">Products</p>
          <h2 className="text-xl font-bold text-black">0</h2>
        </Card>
      </div>
    </DashboardLayout>
  );
}