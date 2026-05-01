import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/orderService";

const statusColors = {
  Pending: "text-yellow-400",
  Confirmed: "text-blue-400",
  "In Kitchen": "text-orange-400",
  Ready: "text-green-400",
  "Out for Delivery": "text-purple-400",
  Delivered: "text-green-500",
  Cancelled: "text-red-500",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const { data } = await getMyOrders();
      setOrders(data || []);
    } catch (error) {
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center text-2xl">
        Loading Orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-10">
          My Orders 📦
        </h1>

        {error && (
          <p className="text-center text-red-500 mb-6">
            {error}
          </p>
        )}

        {/* Empty */}
        {orders.length === 0 ? (
          <div className="card text-center py-14">
            <p className="text-2xl text-slate-300 mb-6">
              No Orders Yet
            </p>

            <Link to="/" className="btn-primary">
              Order Pizza 🍕
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="card"
              >
                {/* Top */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-5">

                  <div>
                    <h2 className="text-2xl font-bold">
                      Order #
                      {order._id?.slice(-6)}
                    </h2>

                    <p className="text-slate-400 text-sm mt-1">
                      {new Date(
                        order.createdAt
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-amber-400">
                      ₹{order.amount}
                    </p>

                    <p
                      className={`font-semibold ${
                        statusColors[
                          order.status
                        ] ||
                        "text-slate-300"
                      }`}
                    >
                      {order.status}
                    </p>
                  </div>
                </div>

                {/* Pizza Details */}
                {order.pizza && (
                  <div className="bg-slate-900 rounded-xl p-4 mb-5 space-y-1 text-sm">
                    <p>
                      <strong>Base:</strong>{" "}
                      {order.pizza.base}
                    </p>

                    <p>
                      <strong>Sauce:</strong>{" "}
                      {order.pizza.sauce}
                    </p>

                    <p>
                      <strong>Cheese:</strong>{" "}
                      {order.pizza.cheese}
                    </p>

                    <p>
                      <strong>Toppings:</strong>{" "}
                      {Array.isArray(
                        order.pizza.veggies
                      )
                        ? order.pizza.veggies.join(
                            ", "
                          )
                        : order.pizza.veggies}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Link
                    to={`/tracking/${order._id}`}
                    className="btn-primary text-center py-3"
                  >
                    Track Order 🚚
                  </Link>

                  <Link
                    to="/"
                    className="btn-gold text-center py-3"
                  >
                    Order Again 🍕
                  </Link>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}