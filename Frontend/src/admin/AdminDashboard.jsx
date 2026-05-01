import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-3">
          Admin Dashboard ⚙️
        </h1>

        <p className="text-center text-slate-400 mb-10">
          Manage orders, inventory, users and analytics
        </p>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-5 mb-10">

          <div className="card text-center">
            <p className="text-slate-400">Total Orders</p>
            <h2 className="text-3xl font-bold text-amber-400 mt-2">
              128
            </h2>
          </div>

          <div className="card text-center">
            <p className="text-slate-400">Pending</p>
            <h2 className="text-3xl font-bold text-yellow-400 mt-2">
              12
            </h2>
          </div>

          <div className="card text-center">
            <p className="text-slate-400">Delivered</p>
            <h2 className="text-3xl font-bold text-green-400 mt-2">
              102
            </h2>
          </div>

          <div className="card text-center">
            <p className="text-slate-400">Low Stock</p>
            <h2 className="text-3xl font-bold text-red-400 mt-2">
              5
            </h2>
          </div>

        </div>

        {/* Main Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">

          <Link
            to="/admin/orders"
            className="card hover:scale-105 transition"
          >
            <h2 className="text-2xl font-bold mb-3 text-amber-400">
              Orders 📦
            </h2>

            <p className="text-slate-300">
              View all customer orders and update status.
            </p>

            <div className="mt-5 btn-primary text-center py-3">
              Manage Orders
            </div>
          </Link>

          <Link
            to="/admin/inventory"
            className="card hover:scale-105 transition"
          >
            <h2 className="text-2xl font-bold mb-3 text-amber-400">
              Inventory 🧀
            </h2>

            <p className="text-slate-300">
              Manage pizza base, cheese, veggies and stock.
            </p>

            <div className="mt-5 btn-gold text-center py-3">
              Manage Stock
            </div>
          </Link>

        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-5">
            Recent Activity 🔔
          </h2>

          <div className="space-y-3 text-slate-300">
            <p>• Order #A124 Delivered</p>
            <p>• Cheese stock updated</p>
            <p>• Order #A126 Pending</p>
            <p>• Tomato sauce low stock alert</p>
          </div>
        </div>

      </div>
    </div>
  );
}